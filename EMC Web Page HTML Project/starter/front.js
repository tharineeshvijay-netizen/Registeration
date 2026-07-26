function validateform()
{
    const name=document.getelementById("name").value
    const mobileno=document.getelementById("Phone no").value
    const email=document.getelementById("email").value
    const password=document.getelementById("password").value
    const subject=document.getelementById("subject").value
    const nameerror=document.getelementById("nameerror")
    const mobilenoerror=document.getelementById("mobilenoerror")
    const emailerror=document.getelementById("emailerror")
    const passworderror=document.getelementById("passworderror")
    const subjecterror=document.getelementById("subjecterror")
    const agreeerror=document.getelementById("agreeerror")
    nameerror.textcontent=""
    mobilenoerror.textcontent=""
    emailerror.textcontent=""
    passworderror.textcontent=""
    subjecterror.textcontent=""
    agreeerror.textcontent=""
    let isvalid=true
    if(name===""||/\d/.test(name))
    {
        nameerror.textcontent="Please enter a valid name"
        isvalid=false
    }
    if(mobileno===""||mobileno.length!==10)
    {
        mobilenoerror.textcontent="Please enter a valid mobile number"
        isvalid=false
    }
    if(email===""||!email.includes('@'))
    {
        emailerror.textcontent="Please enter a valid email"
        isvalid=false
    }
    if(password===""||password.length<6)
    {
        passworderror.textcontent="Please enter a valid password"
        isvalid=false
    }
    if(subject==="")
    {
        subjecterror.textcontent="please select ypur course"
        isvalid=false
    }
    if(!agree)
    {
        agreeerror.textcontent="Please agree to the above information"
        isvalid=false
    }
    return isvalid

}