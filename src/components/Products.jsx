import useFetch from "../hooks/useFetch";

const Products = () => {

  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) {
    return <h1 className="text-white text-center text-3xl mt-10">Loading...</h1>;
  }

  if (error) {
    return <h1 className="text-red-500 text-center text-3xl mt-10">{error}</h1>;
  }

  return (
    <div className="bg-black min-h-screen text-white p-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Photos
      </h1>

      <div className="grid grid-cols-4 gap-6">

        {data.slice(0,12).map((item) => (

          <div
            key={item.id}
            className="border border-gray-600 p-4 rounded-lg"
          >

            <img
              src={item.images[0]}
              alt={item.title}
              className="w-full h-48 object-cover rounded"
            />

            <p className="mt-2 text-sm">
              {item.title}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Products;