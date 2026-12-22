// Autorouter integration test
// Test integration between geometry engine and autorouter
import { createRectangle } from '../../src/core/geometry/primitives';
import { AutorouterAdapterImpl } from '../../src/core/adapters/autorouter';
describe('Autorouter integration', () => {
    it('should validate for routing', async () => {
        const adapter = new AutorouterAdapterImpl();
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const isValid = await adapter.validateForRouting(polygon);
        expect(isValid).toBe(true);
    });
    it('should start auto routing', async () => {
        const adapter = new AutorouterAdapterImpl();
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const jobId = await adapter.startAutoRouting(polygon, 11);
        expect(jobId).toBe('autoroute-job-1');
    });
    it('should poll job status', async () => {
        const adapter = new AutorouterAdapterImpl();
        const status = await adapter.pollJobStatus('autoroute-job-1');
        expect(status).toBe('completed');
    });
});
//# sourceMappingURL=autorouter.test.js.map