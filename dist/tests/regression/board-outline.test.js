// Board outline regression test
// Test that board outline persists correctly through the real API
import { createRectangle } from '../../src/core/geometry/primitives';
import { EditorAPIAdapterImpl } from '../../src/core/adapters/editor-api';
describe('Board outline regression', () => {
    it('should persist board outline through API', async () => {
        const adapter = new EditorAPIAdapterImpl();
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const result = await adapter.createBoardOutline(polygon, 11);
        const persistence = await adapter.validatePersistence(11);
        expect(persistence).toBe(true);
    });
    it('should read board outline from API', async () => {
        const adapter = new EditorAPIAdapterImpl();
        const polygon = await adapter.readBoardOutline(11);
        expect(polygon.segments.length).toBe(0);
    });
});
//# sourceMappingURL=board-outline.test.js.map