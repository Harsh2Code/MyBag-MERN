import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ShoppingProductTile({ product, handleGetProductDetails, handleAddtoCart }) {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      toast.info("Only logged-in users can add products");
      return;
    }
    handleAddtoCart(product?._id);
  };

  return (
    <div className="mb-2 product-tile-container" style={{ height: "100%",width:'14rem', margin: '1rem 2rem', borderRadius: '30px' }}>
      <ToastContainer />
      <div
        onClick={() => handleGetProductDetails(product?._id)}
        className="card d-flex flex-column shadow-s product-tile-card"
        style={{ width: "240px", height: "100%", marginBottom: "10px", borderRadius: '15px' }}
      >
        <div className="position-relative p-1" style={{width: '230px', margin: '0 auto'}}>
          <img
            src={product.image}
            className="card-img-top product-tile-image"
            alt={product.title || "Product image"}
            style={{ objectFit: "fit", height: "300px", width: '96%', borderRadius: '9px', margin: '8px auto'}}
          />
          {product.price > 0 && product.price < product.salePrice && (
            <span
              className="badge rounded-pill bg-info position-absolute top-0 start-0 m-2"
              style={{ zIndex: 10 }}
            >
              Sale
            </span>
          )}
        </div>
        <div className="card-body d-flex flex-column p-2 flex-grow-1">
          <div>
            <div className="d-flex justify-content-between align-items-center">
              <span className="text-5 font-bold mb-1 d-flex justify-items-start text-sm-start mt-0 p-0 px-2 m-0" style={{ fontSize: "1.3rem", fontWeight: '500' }}>{product.title}</span>
              <span
                className="card-title d-flex justify-content-end text-capitalize px-2 text-opacity-50 mb-1"
                style={{ color: "rgba(222, 155, 0, 0.8)", fontSize: "1.1rem", width: "50px", marginLeft: "auto", alignSelf: "flex-start", marginTop: '4px' }}
              >
                {product.brand}
              </span>
            </div>
            <div className="p-2">
              <div className="d-flex justify-content-between align-items-center mb-1">
                {/* Remove or define categoryOptionsMap and brandOptionsMap if needed */}
                {/* <span className="text-sm text-muted">{categoryOptionsMap[product?.category]}</span> */}
                {/* <span className="text-sm text-muted">{brandOptionsMap[product?.brand]}</span> */}
              </div>
              <div className="d-flex justify-content-between align-items-sm-end mb-1" style={{ height: "2.2rem" }}>
                <span
                  className={`${product.salePrice > 0 && product.salePrice > product.price
                      ? "text-decoration-line-through"
                      : "d-none"
                    } text-lg-start text-muted justify-content-flex-start`}
                  style={{ textDecorationColor: "rgba(222, 155, 0, 0.8)" }}
                >
                  ${product.salePrice}
                </span>
                {product.salePrice > 0 ? (
                  <span className="text-lg-end p-0 mr-0 text-muted d-flex justify-content-end" style={{
                    textDecoration: "underline",
                    textDecorationColor: "rgba(222, 155, 0, 0.8)", width: "50px", marginLeft: "auto"
                  }}>${product.price}</span>
                ) : null}
              </div>
            </div>
          </div>
          <button
            onClick={handleAddToCartClick}
            className="btn btn-dark btn-sm m-0"
            style={{borderRadius:'10px'}}
          >
            <ShoppingCart /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShoppingProductTile;
