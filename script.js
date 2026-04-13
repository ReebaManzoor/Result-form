function result() {
    let name = document.getElementById("name").value; 
    let math = Number(document.getElementById("math").value); 
    let eng = Number(document.getElementById("eng").value); 
    let oop = Number(document.getElementById("oop").value);
    let dld = Number(document.getElementById("dld").value);

    let total = math + eng + oop + dld;
    let per = (total / 400) * 100;

    document.getElementById("YY()").innerHTML =
        "NAME: " + name + "<br>PERCENTAGE: " + per + "%";
}