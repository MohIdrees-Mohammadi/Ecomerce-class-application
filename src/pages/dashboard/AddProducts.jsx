import { api } from '../../config/api'
import axios from 'axios'
import React from 'react'

const AddProducts = () => {
    const [product, setProduct] = React.useState({
        productName: "",
        description: "",
        price: "",
        discount: 0,
        category: "",
        subcategory: "",
        brand: "",
        stock: ""
    })
    const [image, setImage] = React.useState(null)
    const [images, setImages] = React.useState([])

    const handleSubmit = async (e) => {
        try {
            e.preventDefault()
            const formData = new FormData();

            Object.entries(product).forEach(([key, value])=> {
                formData.append(key, value)
            })

            formData.append("img", image)
            formData.append("imgs", images)

            const res = await api.post("api/product", formData)
            console.log(res.data)

        } catch (error) {
            console.log(error)
        }
        

    }

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        })
    }

    return (
        <div>
            <form className='flex flex-col justify-center items-center h-screen gap-4'>
                <input value={product.productName} onChange={handleChange} type="text" name="productName" placeholder='product name' />
                <input value={product.description} onChange={handleChange} type="text" name="description" placeholder='product description' />
                <input value={product.price} onChange={handleChange} type="number" name="price" placeholder='product price ' />
                <input value={product.discount} onChange={handleChange} type="number" name="discount" placeholder='discount' />
                <input value={product.category} onChange={handleChange} type="text" name="category" placeholder='category' />
                <input value={product.subcategory} onChange={handleChange} type="text" name="subcategory" placeholder='sub category' />
                <input value={product.brand} onChange={handleChange} type="text" name="brand" placeholder='brand' />
                <input value={product.stock} onChange={handleChange} type="text" name="stock" placeholder='stock' />
                <input type="file" accept='image/*' onChange={(e)=> setImage(e.target.files[0])} />
                <input type="file" accept='image/*' onChange={(e)=> setImages(Array.from(e.target.files))} multiple />
                <button onClick={handleSubmit}>submit</button>
            </form>
        </div>
    )
}

export default AddProducts