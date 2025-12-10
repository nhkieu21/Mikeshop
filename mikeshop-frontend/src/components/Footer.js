import React from "react";

const Footer = () => {
  return (
    <footer className="footer bg-light py-4 mt-5">
      <div className="container">
        <div className="row text-center">
          {/* Payment Methods */}
          <div className="col-12 col-md-6 mb-4 mb-md-0">
            <h3 className="fw-bold">Payment Methods</h3>
            <div className="d-flex justify-content-center flex-wrap gap-3 mt-3">
            <img src="https://img.lazcdn.com/us/domino/e33843e5-0363-4ec9-89d8-5967c636b1ab_VN-53-39.png" alt="Visa" width="50" />
              <img src="https://img.lazcdn.com/us/domino/736ad3c9-867b-4bb0-a7d8-f0d2cbd84f16_VN-53-39.png" alt="Napas" width="50" />
              <img src="https://img.lazcdn.com/us/domino/d594365d-81d9-431e-b028-125d1a46d504_VN-64-64.png" alt="ZaloPay" width="50" />
              <img src="https://img.lazcdn.com/us/domino/c57d926d-e93f-4a59-ad9b-82083c0bc2ce_VN-64-64.png" alt="MoMo" width="50" />
            </div>
          </div>

          {/* Delivery Services */}
          <div className="col-12 col-md-6">
            <h3 className="fw-bold">Delivery Services</h3>
            <div className="d-flex justify-content-center flex-wrap gap-3 mt-3">
              <img src="https://img.lazcdn.com/g/tps/imgextra/i3/O1CN01TmRqKw1hqjKxGAxIf_!!6000000004329-2-tps-96-70.png" alt="J&T Express" width="70" />
              <img src="https://img.lazcdn.com/g/tps/imgextra/i3/O1CN01wysPrK1R8jRG6tesj_!!6000000002067-2-tps-96-70.png" alt="BEST Express" width="70" />
              <img src="https://down-vn.img.susercontent.com/file/59270fb2f3fbb7cbc92fca3877edde3f" alt="Viettel Post" width="70" />
              <img src="https://down-vn.img.susercontent.com/file/957f4eec32b963115f952835c779cd2c" alt="Vietnam Post" width="70" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
