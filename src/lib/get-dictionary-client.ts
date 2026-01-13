// As this is a client component, we need to fetch the dictionary from the client
// This is a helper function to do that
// It's not ideal, but it's the best we can do for now
// We lose the type safety of the dictionary
export const getDictionary = async (locale: string) => {
    try {
        const dictionary = await import(`@/dictionaries/${locale}.json`);
        return dictionary.default;
    } catch (error) {
        // Fallback to English if the locale is not found
        const dictionary = await import(`@/dictionaries/en.json`);
        return dictionary.default;
    }
}