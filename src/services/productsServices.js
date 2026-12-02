import { addDoc, collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';

const productsRef = collection(db, "products");

// traer todos los productos
export const getProducts = async () => {
    try {
        const snapshot = await getDocs(productsRef);

        const productsFormat = snapshot.docs.map((doc) => {
            return {
                id: doc.id,
                ...doc.data()
            };
        });
        return productsFormat;
    } catch (error) {
        console.log('Error al cargar los productos.', error);
        throw error;
    }
};

// traer un producto
export const getProductById = async (id) => {
    try {
        //creamos la referencia al documento
        const productRef = doc(productsRef, id);
        //traemos el documento
        const snapshot = await getDoc(productRef);
        //verificamos si existe
        if (snapshot.exists()) {
            const product = { id: snapshot.id, ...snapshot.data() };
            console.log("Doc: ", product);
            return product;
        } else {
            return null;
        }
    } catch (error) {
        console.error('Error al traer el producto por ID: ', error);
        throw error;
    }
};

// filtramos por categoria
export const getByCategory = async (category) => {
    try {
        let queryRef;

        if (category) {
            queryRef = query(productsRef, where("category", "==", category));
        } else {
            queryRef = productsRef;
        }

        // traemos los documentos de la colección
        const snapshot = await getDocs(queryRef);
        //mapeamos los datos y los formateamos
        const productsFormat = snapshot.docs.map((doc) => {
            return { id: doc.id, ...doc.data() };
        });
        return productsFormat;
    } catch (error) {
        console.error("Error al filtrar productos:", error);
        throw error;
    }
};

// alta de un producto
export const createProduct = async (productData) => {
    try {
        // usar la funcion addDoc y pasarle la coleccion y el doc a agregar
        const docRef = await addDoc(productsRef, productData);

        return docRef.id; // esto es opcional, por si quieren usar el id para algo
    } catch (error) {
        console.error("Error al crear producto:", error);
        throw error;
    }
};


//const producto = { id: 1, data: { name: 'aaa', price: 100 } };

//{
//  id: doc.id,
//...doc.data()
//};

//{
//  id: 1,
//name: 'aaa',
//price: 100
//};