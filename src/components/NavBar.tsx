import { 
  ShoppingCart, 
  Search, 
  Menu, 
  User, 
  LogOut, 
  LogIn,
  Package,
  Heart,
  Settings,
  ChevronDown
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

 export   const NavBar = () => {

    const isAuth = false



    const LogoutHandler = () => {
        console.log('logout bro')
    }
  return (
    <nav className="border-b bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <div className="shrink-0">
              <h1 className="text-2xl font-bold text-primary">ShopEase</h1>
            </div>
            
            {/* Desktop Navigation Links */}
            <div className="hidden md:block ml-10">
              <div className="flex space-x-4">
                <Button variant="ghost" asChild>
                  <a href="/" className="text-sm font-medium">
                    Home
                  </a>
                </Button>
                <Button variant="ghost" asChild>
                  <a href="/products" className="text-sm font-medium">
                    Products
                  </a>
                </Button>
                <Button variant="ghost" asChild>
                  <a href="/deals" className="text-sm font-medium">
                    Deals
                  </a>
                </Button>
                <Button variant="ghost" asChild>
                  <a href="/categories" className="text-sm font-medium">
                    Categories
                  </a>
                </Button>
              </div>
            </div>
          </div>
          
          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-5 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                className="pl-10 w-full"
              />
            </div>
          </div>
          
          {/* Right side icons */}
          <div className="flex items-center space-x-2">
            {/* Cart Icon */}
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
             
                <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  2
                </span>
             
            </Button>
            
            {/* Profile Dropdown with Shadcn */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    {/* <AvatarImage src={isAuth ?  : ""} /> */}
                    <AvatarFallback>
                      {isAuth ? "siddu" : <User className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  {isAuth && <span className="hidden sm:inline-block text-sm font-medium">siddu</span>}
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent align="end" className="w-56">
                {isAuth ? (
                  // Logged In Menu Items
                  <>
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <a href="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a href="/orders" className="cursor-pointer">
                        <Package className="mr-2 h-4 w-4" />
                        <span>My Orders</span>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a href="/wishlist" className="cursor-pointer">
                        <Heart className="mr-2 h-4 w-4" />
                        <span>Wishlist</span>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <a href="/settings" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      className="text-destructive focus:text-destructive"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span onClick={LogoutHandler}>Logout</span>
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem className="cursor-pointer">
                       <LogIn className="mr-2 h-4 w-4" />
                       <a href='/login'>                           
                         <span>Login</span>
                        </a>
                     </DropdownMenuItem>
                     <DropdownMenuItem asChild>
                          <a href="/signup" className="cursor-pointer">
                              <User className="mr-2 h-4 w-4" />
                              <span>Sign Up</span>
                          </a>
                      </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            
            {/* Mobile menu with Shadcn Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-75 sm:w-100">
                <div className="flex flex-col space-y-4 mt-8">
                  {/* Mobile Search */}
                  <div className='relative m-5' >
                    <Search className=" absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search products..."
                      className="pl-10"
                    />
                  </div>
                  
                  {/* Mobile Navigation Links */}
                  <div className="flex flex-col space-y-2">
                    <Button variant="ghost" asChild className="justify-start">
                      <a href="/">Home</a>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start">
                      <a href="/products">Products</a>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start">
                      <a href="/deals">Deals</a>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start">
                      <a href="/categories">Categories</a>
                    </Button>
                  </div>
                  
                  {/* Mobile User Info (if authenticated) */}
                  {isAuth && (
                    <>
                      <DropdownMenuSeparator />
                      <div className="flex items-center space-x-3 px-2">
                        <Avatar>
                          {/* <AvatarImage src={user.avatar} /> */}
                          <AvatarFallback>siddu</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">siddaraj</p>
                          <p className="text-xs text-muted-foreground">siddaran335@gmail.com</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

 