// Görüşme sesini 100 ms'lik parçalar hâlinde altyazıya verir
class Cap extends AudioWorkletProcessor { constructor() { super(); this.b = new Int16Array(1600); this.n = 0; } process([i]) { const c = i[0]; if (c) for (const v of c) { this.b[this.n++] = Math.max(-1, Math.min(1, v)) * 32767; if (this.n === 1600) { this.port.postMessage(this.b.slice()); this.n = 0; } } return true; } }
registerProcessor('cap', Cap);
