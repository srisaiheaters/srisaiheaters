const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".primary-nav");
if(menuButton&&navigation){
 menuButton.addEventListener("click",()=>{const open=navigation.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
 navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navigation.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Open navigation");}));
}
document.querySelectorAll("[data-product]").forEach(link=>link.addEventListener("click",()=>{const select=document.querySelector("#product-type");if(select)select.value=link.dataset.product;}));
const form=document.querySelector("#quote-form");
if(form)form.addEventListener("submit",event=>{
 event.preventDefault();if(!form.reportValidity())return;
 const data=new FormData(form);
 const message=["Hello Sri Sai Heaters,","","I would like to request a quotation.",`Name: ${data.get("name")}`,`Phone: ${data.get("phone")}`,`Product: ${data.get("product")}`,`Requirement: ${data.get("message")||"Please contact me to discuss the details."}`].join("\n");
 window.open(`https://wa.me/919443057630?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
});
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
