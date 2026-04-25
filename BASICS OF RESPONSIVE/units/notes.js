// 1:px:ismein kya hai ki fixed hota hai px matlab ye device ke hisab se change nahi hota hai

// 2:%:% jo hai wo set hota hota hai uske parent element ke hisab se ab jaise 
// eg:html is:body{
//     div =box {
//         div=id
//     }
// }
// style :box height:200px width:200px 
//         id:height:30% and width:30%(matlab ye box ki height and width jo hai 30% hai matlab if height of box=300px and toh id of height=90px)

// eg2:body{
// div=box;
// }
// box height:30% and width:30% matlab ab scrren ke 30% height and width

// 3:vh(viewport height) and vw(viewport width)
// vh:matlab ye jo hai screen ki size ke hisab se lega height ab matlab ab ye chota screen aur dono ke hisab se match hoga
// vw:matlab ye jo hai screen ki size ke hisab se lega width ab matlab ab ye chota screen aur dono ke hisab se match hoga

// eg:html is:body{
//     div =box {
//         div=id
//     }
// }
// box height:200px width:200px but div=inner mein jo hai height:40vh and width:60vw
// matlab ab ismein parent se koi matlab nahi hai ab ye screen ki size ke hisab se manage hoga 

// 4:em and rem
// em:apne parent ke hisab se font set karta hai ye 
// body{
//     div=box{
//         h1
//         h2
//         h3
//     }
// }
// style:box: fontsize=20px and h1:1em(20px) and h2:1.5em(30px)
// for rem:always set to html font size which is 16px 
// box:1rem(16px) and h1:1.5rem(24px)

