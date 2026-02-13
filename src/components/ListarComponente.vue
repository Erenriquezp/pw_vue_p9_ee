<template>
   <div class="container">
      <div class="listado">
         <h2>Lista de Vehículos</h2>
         
         <button @click="cargarTodos" class="btn-reload">Recargar</button>

         <table v-if="lista.length">
            <thead>
               <tr>
                  <th>ID</th>
                  <th>Modelo</th>
                  <th>Chasis</th>
                  <th>Fecha Fabricación</th>
                  <th>Fecha Matrícula</th>
               </tr>
            </thead>
            <tbody>
               <tr v-for="item in lista" :key="item.id">
                  <td>{{ item.id }}</td>
                  <td>{{ item.modelo }}</td>
                  <td>{{ item.chasis }}</td>
                  <td>{{ item.fechaFabricacion }}</td>
                  <td>{{ item.fechaMatricula }}</td>
               </tr>
            </tbody>
         </table>
      </div>
   </div>
</template>
<script>
import { obtenerVehiculos } from '@/clients/AppClient';

export default {
   props: {
      token: {
         type: String,
         default: ''
      }
   },
   data() {
      return {
         lista: [],
         error: null
      };
   },
   methods: {
      async cargarTodos() {
         try {
            if (!this.token) {
               alert('Por favor, ingrese un token');
               return;
            }
            this.lista = await obtenerVehiculos(this.token);
         } catch (error) {
            this.error = "Error al cargar datos";
            alert('Error al cargar vehículos: ' + error.message);
         }
      },
   },
   watch: {
      token(newToken) {
         if (newToken) {
            this.cargarTodos();
         }
      }
   },
   mounted() {
      if (this.token) {
         this.cargarTodos();
      }
   }
};
</script>

<style scoped>

.container {
   max-width: 800px;
   margin: 10px auto;
   padding: 10px;
}

.form-group {
   margin-bottom: 15px;
}

label {
   display: block;
   margin-bottom: 5px;
   font-weight: bold;
}

input[type="text"] {
   width: 100%;
   padding: 8px;
   border: 1px solid #ddd;
   border-radius: 4px;
   box-sizing: border-box;
}

h2 {
   text-align: center;
}

button {
   padding: 5px 10px;
   background-color: #2980b9;
   color: white;
   border: none;
   border-radius: 4px;
   cursor: pointer;
   margin-right: 5px;
}

button:hover {
   background-color: #0c507e;
}

.btn-reload {
   margin-bottom: 10px;
}

.error {
   color: #d63031;
   background-color: #ffe6e6;
   padding: 5px;
   border-radius: 5px;
   margin: 10px;
}

.listado {
   margin-top: 20px;
}

table {
   width: 100%;
   border-collapse: collapse;
   margin-top: 10px;
}

th, td {
   padding: 15px;
   border: 1px solid #ddd;
   text-align: left;
}

th {
   background-color: #f5f5f5;
}

textarea {
  width: 100%;
  height: 150px;
  margin-top: 20px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>