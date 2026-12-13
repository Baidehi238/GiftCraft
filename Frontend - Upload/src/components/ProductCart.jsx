import React from 'react'
import { FaMinus } from 'react-icons/fa6'
import { MdAdd } from 'react-icons/md'

// Props expected:
//   data        — product object { id, name, price, image, category, ... }
//   items       — cart state object { [productId]: quantity }
//   setItems    — setter for items
//   totalPrice  — current total price number
//   setTotalPrice — setter for totalPrice
//   addToCart   — function(product) => void
//   removeFromCart — function(product) => void

const ProductCart = ({ data, items, setItems, totalPrice, setTotalPrice, addToCart, removeFromCart }) => {

    // How many of this product are currently in the cart
    const count = items[data.id] || 0

    const handleAdd = () => {
        addToCart(data)
    }

    const handleRemove = () => {
        removeFromCart(data)
    }

    return (
        <div className='pr-10 flex h-24 w-full justify-between items-center rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300'>
            {/* Left — image + name & quantity */}
            <div className='flex h-full w-full gap-4 items-center'>
                <div className='h-full w-[8%] p-2'>
                    <img
                        src={data.image}
                        className='h-full w-full object-cover rounded-lg'
                        alt={data.name}
                    />
                </div>
                <div>
                    <div className='font-medium text-gray-800'>{data.name}</div>
                    <div className='text-xs text-gray-400'>{data.category}</div>
                </div>
            </div>

            {/* Right — quantity controls + line total */}
            <div className='flex flex-col gap-2 items-end'>
                <button className='inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold border border-white rounded-lg bg-green-500 text-white transition-colors cursor-pointer'>
                    <FaMinus
                        onClick={handleRemove}
                        className='text-sm hover:scale-110 transition-transform'
                    />
                    <span>{count}</span>
                    <MdAdd
                        onClick={handleAdd}
                        className='text-sm hover:scale-110 transition-transform'
                    />
                </button>
                <div className='font-bold text-gray-800'>
                    ₹{(data.price * count).toLocaleString()}
                </div>
            </div>
        </div>
    )
}

export default ProductCart