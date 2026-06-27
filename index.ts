//  TypeScript — interfaces, types, generics, utility types, 
// mapped types, discriminated unions, type narrowing, typed Express routes



// A variable score of type number
// A variable tags that is an array of strings
// A function greet that takes a name string and returns a string

let score:number = 93 ;

let stringArr : Array<string> =["acf","sfcc"]

function greet (user:string):string{
    return "hello Mr "+user;
}

console.log(greet("Parshuram"))


// An interface called Product with — id (number), title (string), price (number), inStock (boolean)
// A function printProduct that takes a Product and logs the title and price

interface Product {
    id:number ,
    title:string,
    price:number,
    inStock:boolean
}


let p1:Product = {
    id:23,
    title:"shirt",
    price:256,
    inStock:true,
}

function printProd(s:Product):void {

    console.log("product title is "+ s.title)
    console.log("product price is "+ s.price)
}

printProd(p1);


// //An interface called BlogPost with:

// readonly id — number
// title — string
// content — string
// author? — optional string
// publishedAt? — optional string


// Create two objects using it — one with author, one without


interface BlogPost{
    readonly id: number,
    title: string,
    content:string,
    author?:string,
    publishedAt?:string
}


let blog1 :BlogPost ={
    id:234,
    title:"dffds",
    content:"asdfghgfdsadfgfds",
    author:"parshu",
    publishedAt:"2oct2023"
}

let blog3 :BlogPost ={
    id:254,
    title:"abcde",
    content:"aqwertyytrewq",
    
    publishedAt:"2oct2023"
}

// blog1.id=9999; -- can not do it -- because id is read only property

type Status = "loading" | "success" | "error"

type ID = string | number


type User = {name:string , isActive: boolean}
type AdminUser = User & {role: string}

let ad1 = {
    name:"parshu",
    isActive:true,
    role:"useronly"
}


// A generic function getFirst that takes an array of any type and returns the first element
// A generic ApiResponse<T> interface with — data: T, status: number, message: string
// Use ApiResponse with your Product interface as the data type


function getFirst<T> (arg:Array<T>) : T {
    return arg[0];
}

console.log(getFirst(['abc','xyz','asd']))
console.log(getFirst([1,2,6]))


interface ApiResponse<T> {
    data: T, 
    status: number,
    message: string
}

const newResponse: ApiResponse<Product> = {
    data:p1 , 
    status:204,
    message: "success"
}


// utility in typescript -- 


// 1. partial <T,K> --- make all fields optinal 

//interface Product {
//     id:number ,
//     title:string,
//     price:number,
//     inStock:boolean
// }


type PartialProduct = Partial<Product> ;

const p2 : PartialProduct = {
    title:"new product",
    price:250
    //rest of field , we havent given as partial key word or utility has made them optinal
}

//2.Required<T> — makes all fields required
//same example on Product 

type RequiredProduct = Required<Product>

const p3 : RequiredProduct = {
    id:256 ,
    title:"tshirt-full",
    price:5689,
    inStock:true
}

//3.Pick<T, K> — pick only certain fields
type PickProduct = Pick<Product , "title" | "price">

const p4 : PickProduct = {
    title:"pant",
    price:999
}

//4.Omit<T, K> — remove certain fields

type OmitProduct = Omit<Product , "id" | "price" >

const p5 : OmitProduct = {
    title:"new shirt",
    inStock:true
}

//5. Record<K, V> — object with keys K and values V

type RecordProduct = Record<string ,Product>

const objProduct :RecordProduct ={
    "online" : p1
}



// implement Partial<T>

type MyPartial <T> = {
   [K in keyof T]? :T[K]
}

//implement Required<T> -- make all field required 
type MyRequired<T> = {
    [K in keyof T]-?:T[K]  //-? -- this makes all optional field as required 
}

//implement MyReadonly<T> -- make all field readonly 

type MyReadonly<T> = {
    readonly[K in keyof T]: T[ K]
}

// Discriminated Unions--

type ApiState <T> = 
     |{status: "loading"} 
    | {status: "success" ,data : T}
    | {status : "error" , error : string}


function handlestate(state: ApiState<Product>):void{
    switch(state.status){
        case "loading" : 
            console.log("we r waiting for result")
            break;
        
        case "success" : 
            console.log(state.data);
            break;
        case "error" : 
            console.log(state.error);
            break;

        default :
            console.log("hello from handlestate function")
    }
}

handlestate({ status: "loading" });
handlestate({ status: "success", data: p1 });
handlestate({ status: "error", error: "something went wrong" });


// //Type Narrowing
// TypeScript needs to narrow a wide type down to a specific one before you can use its properties.
// Four ways to narrow:

// typeof — for primitives
// instanceof — for classes
// in — check if property exists
// Custom type guard — is keyword

//A function formatId that takes ID (which is string | number) and
//  if string returns it uppercased, if number returns it multiplied by 10 — use typeof

function formatId(id : string | number) {
    if(typeof id == "string") console.log(id.toUpperCase())
    if(typeof id == "number") console.log(id*10)
}

formatId("abddedddd");
formatId(536);

interface Car {
  make: string;
  model: string;
  year: number;
}

interface Motorcycle {
  make: string;
  model: string;
  year: number;
  type: "sport" | "cruiser";
}

function isCar(vehical :Car | Motorcycle) :vehical is Car {
   return !("type" in vehical);
}

function display(vehicle: Car | Motorcycle) {
    if(isCar(vehicle)){
        console.log("this is the car")
    }else {
        console.log("this is the motorcycle")
    }
}


function isProduct(obj : unknown) : obj is Product {
    return (
        typeof obj ==="object" &&
        obj != null && 
        "id" in obj && 
        "title" in obj && 
        "price" in obj && 
        "inStock" in obj
    )
}

const unknown1 = { id: 1, title: "shirt", price: 200, inStock: true };
const unknown2 = { name: "parshu" };

console.log(isProduct(unknown1));  
console.log(isProduct(unknown2));  


/// express type -- 
import { Request, Response } from "express";

// Type your req.body, req.params, res.json
// app.post("/login", (req: Request<{}, {}, LoginBody>, res: Response) => {
//   // req.body is now typed as LoginBody
// });

// Request takes 4 generic params — <Params, ResBody, ReqBody, Query>
// Now write:

// An interface LoginBody with email: string and password: string
// An interface UserParams with id: string
// A typed GET route handler for /user/:id — req.params typed as UserParams
// A typed POST route handler for /login — req.body typed as LoginBody

interface LoginBody {
    email : string ,
    password : string 
}

interface UserParams {
    id:string 
}

const getUser = (req : Request<UserParams> , res : Response) => {
    const id = req.params.id
    res.json({id});

}

const login = (req : Request <{},{},LoginBody> , res: Response) => {
    const {email, password} = req.body ;
    res.json({email , password});
}

// The only things you haven't touched that could come up:

// Enums — 10 min read, straightforward
// Decorators — only if interviewer is from NestJS background, low priority