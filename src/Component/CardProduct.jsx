import React from 'react'

export const CardProduct = () => {


  return (
    <div className='container mx-auto p-4 flex flex-col items-center gap-4'>
     
        <h1 className='text-bold-4xl text-orange-600 '> Mystery Box</h1>
            <p className='text-red-600'>Discover the excitement of our Mystery Box! Packed with surprise items, it's the perfect way to add a touch of mystery and fun to your day. Each box contains a unique assortment of goodies, making it an ideal gift for yourself or a loved one. Unbox the thrill and enjoy the unexpected delights that await you!</p>
    <div className="card " style={{ width: '18rem' }}>
  <img src="Scooby.jpg" className="card-img-top" alt="Scooby Doo" />
  <div className="card-body bg-white m-2 rounded-corner rounded-lg shadow-2xl shadow-orange-600/50">
    <h5 className="card-title text-orange-600-lg font-bold">Scooby Doo </h5>
    <p className="card-text text-orange-600">Price: $19.99</p>
    <a href="#" className="bg-yellow-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
      Buy Now
    </a>
    </div>
    </div>
      <div className="card " style={{ width: '18rem'}}>
  <img src="shaggy.jpg" className="card-img-top" alt="Shaggy Rogers" />
  <div className="card-body bg-white m-2 rounded-corner rounded-lg shadow-2xl shadow-orange-600/50">
    <h5 className="card-title text-orange-600-lg font-bold">Shaggy Rogers </h5>
    <p className="card-text text-orange-600">Price: $15.99</p>
    <a href="#" className="bg-yellow-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded">
      Buy Now
    </a>
     </div>
 

    </div>
    </div>

  )
}
