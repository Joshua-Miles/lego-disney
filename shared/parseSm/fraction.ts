function gcd(a: number, b: number) {
    if (!a) return b;
    if (!b) return a;
    while (true) {
        a %= b;
        if (!a) return b;
        b %= a;
        if (!b) return a;
    }
}

export class Fraction {
    constructor(
        public n: number,
        public d: number = 1,
    ) { }

    add(f: Fraction) {
        if (f.d === this.d) {
            return new Fraction(this.n + f.n, this.d);
        }
        return new Fraction(this.n * f.d + this.d * f.n, this.d * f.d).simplify();
    }

    mod(f: Fraction) {
        return new Fraction((f.d * this.n) % (f.n * this.d), f.d * this.d);
    }

    simplify() {
        const reduceBy = gcd(this.n, this.d);
        return new Fraction(this.n / reduceBy, this.d / reduceBy);
    }

    toString() {
        return (this.n / this.d).toString();
    }
}