import React from 'react'
import NavBar from './NavBar'

const SearchEmployee = () => {
  return (
    <div>
        <NavBar/>
      <div classNameName="container" style={{padding:10,margin:50}}>
        <h1 style={{marginBottom:50}}>Employee Search</h1>
        <div className="row g-3 ">
            <div className="col-12-col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">

                <div className="row g-3 ">
                    <div className="col-12 col-sm-6 col-md-6 col-lg-6 col-xl-6 col-xxl-6">

                        <label htmlFor="" className="form-label">Employee Code</label>
                        <input type="text" className="form-control" />

                    </div>
                    <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">


                        <label for="" className="form-label"></label>
                        <button className="btn btn-primary">Search</button>

                    </div>
                </div>



            </div>
        </div>
      </div>
    </div>
  )
}

export default SearchEmployee
