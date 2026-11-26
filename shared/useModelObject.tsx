import { createContext, ReactNode, SetStateAction, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Box3, FileLoader, Group, Object3DEventMap, Vector3 } from "three";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { Semaphore } from "./semaphore";

export type ModelObjectDataSource = { name: string, objData: string | ArrayBuffer, mtlData: string | ArrayBuffer }

export type ModelObjectModuleSource = { name: string, obj: string, mtl: string }

export type ModelObjectSource =
    ModelObjectDataSource
    | ModelObjectModuleSource


export function useModelObject(source: ModelObjectSource): ReturnType<typeof useModelObjectFromData> {
    if ('objData' in source) {
        return useModelObjectFromData(source);
    } else {
        return useModelObjectFromModule(source);
    }
}

type ModelLoaderState = {
    isLoading: boolean;
}

type TemplateNode = {
    source: ModelObjectModuleSource
    object: Group<Object3DEventMap> | null
    size: Vector3 | null
    center: Vector3 | null
}

type ProvisionedModelNode = {
    template: TemplateNode;
    objectCopy: Group<Object3DEventMap> | null;
}

type ModelLoaderRef = {
    idSerial: number;
    templates: Record<string, TemplateNode>;
    provisioned: ProvisionedModelNode[];
    // queue: TemplateNode[];
    longLoad: boolean
    semaphore: Semaphore;
    // queueIsProcessing: boolean;
}

type ModelLoaderResult = {
    object: Group<Object3DEventMap> | null
    size: Vector3 | null
    center: Vector3 | null
}

type ModelLoaderResultId = number & {
    __module_loader_result_id__: true;
}

class ModelLoader {

    constructor(
        private ref: ModelLoaderRef,
        private state: ModelLoaderState,
        private setState: (state: SetStateAction<ModelLoaderState>) => any
    ) { }

    get isLoading() {
        return this.state.isLoading
    }

    get isLongLoad() {
        return this.state.isLoading && this.ref.longLoad
    }

    provision(source: ModelObjectModuleSource): ModelLoaderResultId {
        const id = this.ref.idSerial++;
        const template = this.getTemplate(source);

        const node: ProvisionedModelNode = {
            template,
            objectCopy: null
        }

        this.ref.provisioned[id] = node;

        return id as ModelLoaderResultId;
    }

    get(id: ModelLoaderResultId): ModelLoaderResult {
        const provisioned = this.ref.provisioned[id];
        if (provisioned.objectCopy === null && provisioned.template.object !== null) {
            provisioned.objectCopy = provisioned.template.object.clone()
            provisioned.objectCopy.traverse(function (object) {
                /** @ts-ignore */
                if (object.isMesh && object.material && !Array.isArray(object.material)) {
                    /** @ts-ignore */
                    object.material = object.material.clone()
                }
                /** @ts-ignore */
                if (object.isMesh && object.material && Array.isArray(object.material)) {
                    /** @ts-ignore */
                    object.material = object.material.map(material => material.clone())
                }
            });
        }
        return {
            object: provisioned.objectCopy,
            size: provisioned.template.size?.clone() ?? null,
            center: provisioned.template.center?.clone() ?? null
        }
    }

    flagLongLoad() {
        this.ref.longLoad = true
    }

    preload(source: ModelObjectModuleSource) {
        this.getTemplate(source);
    }

    private getTemplate(source: ModelObjectModuleSource) {
        const key = this.key(source);
        if (!(key in this.ref.templates)) {
            this.ref.templates[key] = {
                source,
                object: null,
                size: null,
                center: null
            }
            this.enqueue(this.ref.templates[key]);
        }
        return this.ref.templates[key];
    }

    private key(source: ModelObjectModuleSource) {
        return `${source.obj}.${source.mtl}`
    }

    static batchSize = 4;

    private async enqueue(node: TemplateNode) {
        const { semaphore } = this.ref;
        await new Promise(resolve => setTimeout(resolve, 1))
        if (semaphore.isEmpty) {
            this.setState(state => ({ ...state, isLoading: true }))
        }
        await semaphore.use(async () => {
            Object.assign(node, await this.loadTemplateFromSource(node.source))
        })
        if (semaphore.isEmpty) {
            this.ref.longLoad = false
            this.setState(state => ({ ...state, isLoading: false }));
        }
    }

    private async loadTemplateFromSource(source: ModelObjectModuleSource): Promise<TemplateNode> {
        const [objFileContent, mtlFileContent] = await Promise.all([
            this.loadFile(source.obj),
            this.loadFile(source.mtl)
        ])
        const material = new MTLLoader().parse(mtlFileContent, `${source.name}.mtl`)
        const objLoader = new OBJLoader();
        objLoader.setMaterials(material)
        const object = objLoader.parse(objFileContent)
        const boundingBox = new Box3().setFromObject(object)
        const size = new Vector3();
        boundingBox.getSize(size)
        const center = new Vector3()
        boundingBox.getCenter(center)
        return {
            source,
            object,
            size,
            center
        }
    }

    private loadFile(source: string) {
        return new Promise<any>(resolve => {
            const fileLoader = new FileLoader();
            fileLoader.load(source, (result) => {
                resolve(result)
            })
        })
    }

    static initialRef: ModelLoaderRef = {
        idSerial: 0,
        templates: {},
        provisioned: [],
        longLoad: true,
        // queue: [],
        semaphore: new Semaphore(ModelLoader.batchSize),
        // queueIsProcessing: false
    }

    static initialState: ModelLoaderState = {
        isLoading: false
    }
}


const ModelLoaderContext = createContext<ModelLoader>(new ModelLoader(ModelLoader.initialRef, ModelLoader.initialState, () => { }))


export function ModelLoaderProvider({ children, preload = [] }: { children: ReactNode, preload?: ModelObjectModuleSource[] }) {
    const ref = useRef<ModelLoaderRef>(ModelLoader.initialRef);
    const [state, setState] = useState<ModelLoaderState>(ModelLoader.initialState);
    const modelLoader = new ModelLoader(ref.current, state, setState);
    useEffect(() => {
        for (let source of preload) {
            modelLoader.preload(source)
        }
    }, [])

    return (
        <ModelLoaderContext.Provider value={modelLoader}>
            {children}
        </ModelLoaderContext.Provider>
    )
}

export function useModelLoader() {
    const modelLoader = useContext(ModelLoaderContext);
    return modelLoader
}

function useModelObjectFromData(source: ModelObjectDataSource): ModelLoaderResult {
    const [state, setState] = useState<ModelLoaderResult>({
        object: null,
        size: null,
        center: null
    });

    const mtlFile = source.mtlData;
    const objFile = source.objData;

    const decoder = new TextDecoder('utf-8');

    const mtlFileContent = typeof mtlFile === 'string' ? mtlFile : decoder.decode(mtlFile);
    const objFileContent = typeof objFile === 'string' ? objFile : decoder.decode(objFile);

    useEffect(() => {
        const material = new MTLLoader().parse(mtlFileContent, `${source.name}.mtl`)
        const objLoader = new OBJLoader();
        objLoader.setMaterials(material)
        const object = objLoader.parse(objFileContent)
        const boundingBox = new Box3().setFromObject(object)
        const size = new Vector3();
        boundingBox.getSize(size)
        const center = new Vector3()
        setState({ object, size, center })
    }, [objFileContent, mtlFileContent])

    return state
}


export function useModelObjectFromModule(source: ModelObjectModuleSource): ModelLoaderResult {
    const modelLoader = useContext(ModelLoaderContext);
    const objectId = useMemo(() => {
        return modelLoader.provision(source);
    }, Object.values(source))
    return modelLoader.get(objectId);
}
