// Gerber integration test
// Test integration between geometry engine and Gerber export
import { createRectangle } from '../../src/core/geometry/primitives';
import { GerberAdapterImpl } from '../../src/core/adapters/gerber';
describe('Gerber integration', () => {
    it('should export Gerber file', async () => {
        const adapter = new GerberAdapterImpl();
        const polygon = createRectangle(0, 0, 96.5, 49.5);
        const filename = await adapter.exportGerber(polygon, 'PrompterBadge_Gerber');
        expect(filename).toBe('PrompterBadge_Gerber');
    });
    it('should validate Gerber export', async () => {
        const adapter = new GerberAdapterImpl();
        const isValid = await adapter.validateGerberExport('PrompterBadge_Gerber');
        expect(isValid).toBe(true);
    });
});
//# sourceMappingURL=gerber.test.js.map