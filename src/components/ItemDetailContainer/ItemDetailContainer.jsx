import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { getProductById } from "../../services/productsServices";

export const ItemDetailContainer = () => {
    const { id } = useParams();
    const [itemDetail, setItemDetail] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setItemDetail(null);
        setLoading(true);
        setError(null);
        // 
        getProductById(id)
            .then((data) => setItemDetail(data))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));

        // const fetchProduct = async () => {
        //     try {
        //         const data = await getProductById(id);
        //         setItemDetail(data);
        //     } catch (error) {
        //         setErrors(error.message);
        //     } finally {
        //         setLoading(false);
        //     }
        // };
        // fetchProduct();

    }, [id]);


    if (loading) {
        return <p>Cargando...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!itemDetail) {
        return <p>Producto no encontrado.</p>
    }

    return (
        <section>
            <h1>Detalles del producto</h1>
            <div className="products-container">
                <ItemDetail item={itemDetail} />
            </div>
        </section>
    )
}