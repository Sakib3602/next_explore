import Image from "next/image";

const HomePage = async () => {
  const res = await fetch("http://localhost:3009/Tech");
  const data = await res.json();
  console.log(data);
  return (
    <div className="flex flex-wrap justify-center gap-4 p-4">
      {data?.map((item) => (
        <div
          key={item.id}
          className="max-w-xs p-6 rounded-md shadow-md bg-white text-gray-900"
        >
          <Image
            width={100}
            height={288}
            alt={item.name}
            loading="lazy" 
            src={
              "https://img.freepik.com/free-photo/laptop-stone-surface-sea-background_1232-430.jpg?semt=ais_hybrid&w=740&q=80"
            }
            className="object-cover object-center w-full rounded-md h-72 bg-gray-200"
          ></Image>
          <div className="mt-6 mb-2">
            <h2 className="text-xl font-semibold tracking-wide">{item.name}</h2>
            <span className="block text-sm font-medium text-gray-500">
              {typeof item.price === "number"
                ? `${item.price} BDT`
                : item.price}
            </span>
          </div>
          <p className="text-sm text-gray-700">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default HomePage;
