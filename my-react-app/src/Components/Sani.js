import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; 
const Sani = () => {
  return (
    <div className='container mt-5'>
      <div className="row">

        {/* Card 1 */}
        <div className='col-lg-4 col-md-6 col-sm-12 mb-4'>
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Card Title 1</h5>
              <p className="card-text">This is a short description of the first card.</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className='col-lg-4 col-md-6 col-sm-12 mb-4'>
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Card Title 2</h5>
              <p className="card-text">This is a short description of the second card.</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className='col-lg-4 col-md-6 col-sm-12 mb-4'>
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Card Title 3</h5>
              <p className="card-text">This is a short description of the third card.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Sani;
