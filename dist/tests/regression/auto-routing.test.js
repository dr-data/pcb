// Auto-routing regression test
// Test that auto-routing succeeds after board outline repair
import { createRectangle } from '../../src/core/geometry/primitives';
import { AutorouterAdapterImpl } from '../../src/core/adapters/autorouter';
describe('Auto-routing regression', () => {
    it('should succeed after board outline repair', async () => {
        const adapter = new AutorouterAdapterImpl();
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const isValid = await adapter.validateForRouting(polygon);
        expect(isValid).toBe(true);
        const jobId = await adapter.startAutoRouting(polygon, 11);
        const status = await adapter.pollJobStatus(jobId);
        expect(status).toBe('completed');
    });
    it('should fail when board outline is not closed', async () => {
        const adapter = new AutorouterAdapterImpl();
        const points = [
            { x: 0, y: 0 },
            { x: 96.5, y: 0 },
            { x: 96.5, y: 49.5 },
        ];
        const polygon = { type: 'POLYLINE', segments: [], arcs: [], holes: [] };
        const isValid = await adapter.validateForRouting(polygon);
        expect(isValid).toBe(false);
    });
});
//# sourceMappingURL=auto-routing.test.js.map