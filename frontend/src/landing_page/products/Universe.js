import React from 'react';

function Universe() {
    return ( 
  <div className="container fs-5 mt-5">
    <div className="row text-center">
        <h1 className='mt-5'>The Zerodha Universe</h1>
        <p className='mb-5'>Extend your trading and investment experience even further with our partner platforms</p>
        <div className="col-4 p-3 mt-5">
            <img src= "media/smallcaseLogo.png"style={{width:"80%"}}/>
            <p className='text muted text small p-4'>Thematic investment platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
            <img src= "media/streakLogo.png"style={{width:"70%"}}/>
            <p className='text muted text small p-3'>Algo & strategy platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
            <img src= "media\sensibullLogo.svg" style={{width:"80%"}}/>
            <p className='text muted text small p-5'>Options Trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
            <img src= "media\zerodhaFundhouse.png"style={{width:"80%"}}/>
            <p className='text muted text small p-5'>Assests Managemnt</p>
        </div>
        <div className="col-4 p-3 mt-5">
            <img src= "media/goldenpiLogo.png" style={{width:"80%"}}/>
            <p className='text muted text small p-5'>Bonds Trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5">
            <img src= "media/dittoLogo.png" style={{width:"60%"}}/>
            <p className='text muted text small p-5'>Insurance</p>
        </div>
        <button className ='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%", margin: "0 auto"}}>SignUp Now</button>
        </div>

    </div>
     );
}

export default Universe;