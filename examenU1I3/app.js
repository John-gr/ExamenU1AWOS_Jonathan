const form=document.getElementById("form");
const content=document.getElementById("content");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const inputQ=document.getElementById("inputQ").value;
    const inputFrom=document.getElementById("inputFrom").value;
    const inputTo=document.getElementById("inputTo").value;
    content.textContent="";
    console.log(inputQ,inputFrom,inputTo)
    if(inputQ===""){
        content.innerHTML=`<h2>Error, parametro vacio</h2>`;
        return;
    }
    if(inputFrom===""||inputTo===""){
        buscarNoticiasSinFecha(inputQ);
    }else{
        buscarNoticias(inputQ,inputFrom,inputTo);
    }
})

const buscarNoticias=async(q,form,to)=>{
    const response=await fetch(`https://newsapi.org/v2/everything?q=${q}&from=${form}&to=${to}&sortBy=popularity&apiKey=27e79e81bed24b2084fb6e219891d6a4`);
    if(!response.ok){
        content.innerHTML=`<h2>Error, noticias no encontradas</h2>`;
    }else{
        const data = await response.json();
        if(data.totalResults===0){
            content.innerHTML=`<h2>Error, noticias no encontradas</h2>`;
            return;
        }
        data.articles.forEach(article => {
            const divN = document.createElement("div");
            divN.classList.add("col-md-6");
            if(article.urlToImage==null){
                article.urlToImage="https://user-images.githubusercontent.com/24848110/33519396-7e56363c-d79d-11e7-969b-09782f5ccbab.png"
            }
            divN.innerHTML = `
        <div class="card" style="width: 18rem;">
  <img src="${article.urlToImage}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">Titulo: ${article.title}</h5>
    <h6 class="card-title">Descripcion: ${article.description}</h6>
    <h6 class="card-title">Medio: ${article.source.name}</h6>
    <h6 class="card-title">Fecha: ${article.publishedAt}</h6>
    <a href="${article.url}" class="btn btn-primary">Ver Noticia</a>
  </div>
</div>
        `;
            content.appendChild(divN)
        })
    }
}

const buscarNoticiasSinFecha=async(q)=>{
    const response=await fetch(`https://newsapi.org/v2/everything?q=${q}&sortBy=popularity&apiKey=27e79e81bed24b2084fb6e219891d6a4`);
    if(!response.ok){
        content.innerHTML=`<h2>Error, noticias no encontradas</h2>`;
    }else{
        const data = await response.json();
        if(data.totalResults===0){
            content.innerHTML=`<h2>Error, noticias no encontradas</h2>`;
            return;
        }
        data.articles.forEach(article => {
            const divN = document.createElement("div");
            divN.classList.add("col-md-6");
            if(article.urlToImage==null){
                article.urlToImage="https://user-images.githubusercontent.com/24848110/33519396-7e56363c-d79d-11e7-969b-09782f5ccbab.png"
            }
            divN.innerHTML = `
        <div class="card" style="width: 18rem;">
  <img src="${article.urlToImage}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">Titulo: ${article.title}</h5>
    <h6 class="card-title">Descripcion: ${article.description}</h6>
    <h6 class="card-title">Medio: ${article.source.name}</h6>
    <h6 class="card-title">Fecha: ${article.publishedAt}</h6>
    <a href="${article.url}" class="btn btn-primary">Ver Noticia</a>
  </div>
</div>
        `;
            content.appendChild(divN)
        })
    }
}