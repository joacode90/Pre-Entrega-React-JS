import { collection, doc, getDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

const productsRef = collection(db, "products");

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

// función que sólo pide un documento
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