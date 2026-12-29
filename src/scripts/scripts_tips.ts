import { computed, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';

export function useImageToggle(defaultImage: string, alternateImage: string) {
    const router = useRouter();
    const isAlternateVisible = ref(false);

    const currentImage = computed(() => {
        return isAlternateVisible.value ? alternateImage : defaultImage;
    });

    const toggleImage = () => {
        isAlternateVisible.value = !isAlternateVisible.value;
    };

    return reactive({
        router,
        currentImage,
        toggleImage,
    });
}

export function useImageScale() {
    const scale = ref(1);

    const scaleImage = () => {
        scale.value = scale.value === 1 ? 3 : 1;
    }

    return reactive({
        scale,
        scaleImage,
    });
}
