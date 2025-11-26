import { useState } from 'react'
import productsData from './products'
import './App.css';



function App() {
  const [products, setProducts] = useState(productsData);
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);



  const handleSearch = (e) =>{
    setSearch(e.target.value);
    const filtered = productsData.filter((p)=>
    p.name.toLowerCase().includes(e.target.value.toLowerCase())
    )
    setProducts(filtered)

  }

  const handleSort = () =>{
    const sorted = [...products].sort((a, b)=>
    sortAsc ? a.price - b.price : b.price - a.price
    )
    setSortAsc(!sortAsc);
    setProducts(sorted)
  }
  return (
    <>
      <div className='w-full max-w-md mx-auto bg-blue-500 shadow-md rounded-lg px-4 my-8'>
        <h1 className='text-center py-3 text-2xl font-bold text-white'>Product List</h1>
      </div>
      <div className="flex flex-col sm:flex-row justify-center gap-4 my-6">
    <input
      type="text"
      placeholder="Search product..."
      value={search}
      onChange={handleSearch}
      className="border-2 border-gray-300 rounded-lg p-2 w-72 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />

    <button className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition'
     onClick={handleSort}>
        Sort By Price {sortAsc ? "(Low → High)" : "(High → Low)"}
      </button>
  </div>
  <div className='max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4'>
   {products.map((product)=>(
    <div
      key={product.id}
      className='borded rounded-xl shadow-lg p-4 bg-white hover:shadow-2xl transition transform hover:-translate-y-1'
    >
      <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover  rounded-lg mb-4"
        />
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-blue-600 font-bold mt-1">₹{product.price}</p>

    </div>
   ))}

  </div>

    </>
  )
}

export default App
