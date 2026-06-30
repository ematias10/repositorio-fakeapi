export const getElectronics = async () => {
    try {
        const response = await
            fetch('https://fakestoreapi.com/products/category/electronics');
        // Validación de respuesta (Fidelity to HTTP standard)
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Error en el servicio de productos:", error);
        throw error;
    }
};