const express = require('express' ) ;
const app = express() ;

app.use(express.json()) ;
const port = 3000 ;


let todos = [] ;
let idcnt = 1 ;


app.post( '/todos' , function(req , res ) {
    const {title} = req.body; 

    if( !title) return res.status( 400 ).json({ error: 'Title is required' }) ;
       
   const todo = {
        id: idcnt++,
        title:title,
        completed: false ,
   };

   todos.push( todo ) ;
   res.status( 201 ).json(todo) ;
    
});


app.get( '/todos', function(req, res ){
  res.json(todos) ;
});


app.delete( 'todos/:id', function(req , res ){
const id = req.params.id ;
todos = todos.filter( todo => todo.id != id ) ;
res.jsos({message : "todo deleted "});
});



app.listen( port, function(){
    console.log( `todo server running on port %{port }`) ;
});



