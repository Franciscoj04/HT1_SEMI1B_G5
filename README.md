# HT1_SEMI1B_G5
Despliegue de APIs en Máquinas Virtuales con Balanceador de Carga

endpoints requeridos
curl http://localhost:3000/check 
    ok
curl http://localhost:3000/info
    {"Instancia":"Maquina 1 - Api 1","Curso":"Seminario de Sistemas 1 A","Grupo":"Grupo 5"}
curl http://localhost:5000/check
    ok
curl http://localhost:5000/info
    {"Curso":"Seminario de Sistemas 1 A","Grupo":"Grupo 5","Instancia":"Maquina 2 - Api 2"}