// Editor API integration test
// Test integration between geometry engine and editor API
import { createRectangle } from '../../src/core/geometry/primitives';
import { EditorAPIAdapterImpl } from '../../src/core/adapters/editor-api';
describe('Editor API integration', () => {
    it('should create board outline', async () => {
        const adapter = new EditorAPIAdapterImpl();
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const result = await adapter.createBoardOutline(polygon, 11);
        expect(result).toContain('RECT');
    });
    it('should read board outline', async () => {
        const adapter = new EditorAPIAdapterImpl();
        const polygon = await adapter.readBoardOutline(11);
        expect(polygon.segments.length).toBe(0);
    });
    it('should validate persistence', async () => {
        const adapter = new EditorAPIAdapterImpl();
        const persistence = await adapter.validatePersistence(11);
        expect(persistence).toBe(true);
    });
});
//# sourceMappingURL=editor-api.test.js.map