

export class Semaphore {
    private limit: number;
    private queue: ((value: unknown) => void)[];
    private used: number;

    constructor(limit: number) {
        if (typeof limit !== 'number') {
            throw new TypeError(`Expected limit to be a number, got ${typeof limit}`)
        }

        if (limit < 1) {
            throw new Error('limit cannot be less than 1')
        }

        this.limit = limit
        this.queue = []
        this.used = 0
    }

    get isEmpty() {
        return this.used === 0;
    }

    aquire() {
        if (this.used < this.limit) {
            this.used += 1
            return Promise.resolve()
        }

        return new Promise((resolve) => {
            this.queue.push(resolve)
        })
    }

    release() {
        if (this.queue.length) {
            this.queue.shift()?.(null);
        } else {
            this.used -= 1
        }
    }

    use(fn: () => any) {
        return this.aquire().then(fn).then(
            (val) => { this.release(); return val },
            (err) => { this.release(); throw err }
        )
    }
}
