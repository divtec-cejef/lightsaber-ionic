import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

export function useHapticFeedback() {
    /**
     * Vibration forte pour l'allumage du sabre.
     * ImpactStyle.Heavy = vibration courte et puissante.
     */
    async function vibrateIgnite() {
        try {
            await Haptics.impact({ style: ImpactStyle.Heavy });
        } catch {
            // Haptics n'est pas disponible dans le navigateur desktop
        }
    }

    /**
     * Vibration moyenne pour le swing.
     * ImpactStyle.Medium = vibration moderee.
     */
    async function vibrateSwing() {
        try {
            await Haptics.impact({ style: ImpactStyle.Medium });
        } catch {
            // Pas disponible dans le navigateur
        }
    }

    /**
     * Vibration de type "notification warning" pour l'extinction.
     * Produit un pattern de vibration different (deux impulsions courtes).
     */
    async function vibrateRetract() {
        try {
            await Haptics.notification({ type: NotificationType.Warning });
        } catch {
            // Pas disponible dans le navigateur
        }
    }

    return { vibrateIgnite, vibrateSwing, vibrateRetract };
}
