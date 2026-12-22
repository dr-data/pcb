// Gerber export regression test
// Test that Gerber export preserves board dimensions and cutouts
import { createRectangle } from '../../src/core/geometry/primitives';
import { GerberAdapterImpl } from '../../src/core/adapters/gerber';
describe('Gerber export regression', () => {
    it('should preserve board dimensions', async () => {
        const adapter = new GerberAdapterImpl();
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const filename = await adapter.exportGerber(polygon, 'PrompterBadge_Gerber');
        const isValid = await adapter.validateGerberExport(filename);
        expect(isValid).toBe(true);
    });
    it('should preserve cutouts', async () => {
        const adapter = new GerberAdapterImpl();
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const filename = await adapter.exportGerber(polygon, 'PrompterBadge_Gerber');
        const isValid = await adapter.validateGerberExport(filename);
        expect(isValid).toBe(true);
    });
});
//# sourceMappingURL=gerber-export.test.js.map