import "bootstrap/dist/css/bootstrap.min.css";
import produs from "./databast";
function Product() {
  return (
    <>
      <div className="container">
        <div className="row mt-5 justify-content-center">
          {produs.map((item) => {
            return (
              <div
                key={item.id}
                className="col-12 bg-accent sm:col-6 lg:col-4 xl:col-3"
              >
                <img className=" w-100 rounded-3" src={item.image} alt="" />
                <p>{item.elemant}</p>
                <h1>{item.ment}</h1>
                <h2>{item.noor}</h2>
                <h3>{item.price}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Product;
