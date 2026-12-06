// CN5006 Week 10 - Online Library backend - Dinesh Gharti (3215166), Lab Group 24
import mongoose from 'mongoose';
const BookScheme= new mongoose.Schema({
    booktitle:{
     type:String,
     required:true   
    },
    PubYear:Number,
    author:String,
    Topic:String, 
    formate:String
    
    })
    
    export default mongoose.model('bookmodel', BookScheme, 'BookCollection2');
  