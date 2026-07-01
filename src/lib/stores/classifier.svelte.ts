export type ClassificationResult = {
    label: string;
    confidence: number;
};

type ClassifierState = {
    isLoading: boolean;
    error: string | null;
    results: ClassificationResult[] | null;
};

export const classifierState = $state<ClassifierState>({
    isLoading: false,
    error: null,
    results: null,
});

export function resetClassifierState() {
    classifierState.isLoading = false;
    classifierState.error = null;
    classifierState.results = null;
}