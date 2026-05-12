    import "./Services.css"
    import TimeToLeaveSharpIcon from '@mui/icons-material/TimeToLeaveSharp';
    import CreditCardTwoToneIcon from '@mui/icons-material/CreditCardTwoTone';
    import SecurityIcon from '@mui/icons-material/Security';
    import HeadsetIcon from '@mui/icons-material/Headset';
const wrapperData = [
  {
    id: 1,
    icon: <TimeToLeaveSharpIcon/>, 
    title: "Free Shipping",
    decs: "Lorem ipsum dolor sit amet",
    bg: "#fdefe6", 
  },
  {
    id: 2,
    icon: <CreditCardTwoToneIcon/>,
    title: "Safe Payment",
    decs: "Lorem ipsum dolor sit amet",
    bg: "#ceebe9",
  },
  {
    id: 3,
    icon: <SecurityIcon/>,
    title: "Secure Payment",
    decs: "Lorem ipsum dolor sit amet",
    bg: "#e2f2b2",
  },
  {
    id: 4,
    icon: <HeadsetIcon />,
    title: "Back Guarantee",
    decs: "Lorem ipsum dolor sit amet",
    bg: "#d6e5fb",
  },
];

function Services(){
    return(
        <>
        <section>
            <div className="container1">
                <div className="wrapper-parent">
                  {
                    wrapperData.map((item)=>{
                        return(
                              <div className="card-parent" style={{backgroundColor :` ${item.bg}`}} >
                            <div className="icon">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.decs}</p>
                        </div>
                        )
                      
                    })
                  }
                  {/* dfdfdgdg */}
            </div>
            </div>
            
        </section>
        </>
    )
}
export default Services ;
