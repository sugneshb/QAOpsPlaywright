class LoginPage{

    constructor(page)
    {
        this.page = page;
        this.signInButton =  page.getByRole('button',{name:'Login'});
        this.userEmail = page.getByPlaceholder('email@example.com');
        this.userPassowrd = page.getByPlaceholder('enter your passsword')
    }

    async goTo(){
        await this.page.goto('https://rahulshettyacademy.com/client/');
    }
    async validLogin(Email,password)
    {   
    
        await this.userEmail.fill(Email);
        await this.userPassowrd.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}
module.exports = {LoginPage};