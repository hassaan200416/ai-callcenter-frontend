
export const uploadService = {
    uploadFile: async (file: File) => {
        // mock upload
        return Promise.resolve({ id: '1', name: file.name });
    },
};
