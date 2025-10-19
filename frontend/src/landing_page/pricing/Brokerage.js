import React from 'react';

function Brokerage() {
    return ( 
        <div className="container text-center">
            <div className="row p-5 mt-5 border-top ">
                <div className='col-8 p-4'>
                    <a href="" style={{textDecoration:"none"}}><h3 className='fs-5'>Brokerage calculator</h3></a>
                    <ul style={{textAlign:"left",lineHeight:"2.5", fontSize:"16px"}} className='text-muted'>
                        <li>call & Trade and RMS auto-squaredoff : Additional charges of 50 + GST per order.</li>
                        <li>Digital contract notes will be sent via email</li>
                        <li>physical copies of contract notes,if required, shall be charged 20 per contract note.Courier charges apply.</li>
                        <li>For NRI account(non-PIS), 0.5% or 100 per executed order for equity(whichever is lower).</li>
                        <li>if the account is in debit balance, any order placed will be charged 40 per executed order instead of 20 per excecuted order.</li>
                    </ul>
                </div>
                <div className='col-4 p-4'>
                   <a href="" style={{textDecoration:"none"}}><h3 className='fs-5'>List of charges</h3></a> 
                </div>
            </div>
        </div>
     );
}

export default Brokerage;