<template>
    <div class="container">
        <form @submit.prevent="handleSubmit">

            <div class="form-group">
                <label for="token">Token</label>
                <input type="text" id="token" name="token" v-model="token">
            </div>
            <div class="form-group">
                <label for="id">ID</label>
                <input type="text" id="id" name="id" v-model="id">
            </div>
            <div class="form-group">
                <label for="modelo" >Modelo</label>
                <input type="text" id="modelo" name="modelo" v-model="modelo">
            </div>
            <div class="form-group">
                <label for="chasis">Chasis</label>
                <input type="number" id="chasis" name="chasis" v-model.number="chasis">
            </div>
            <div class="form-group">
                <label for="fechaFabricacion">Fecha de Fabricacion</label>
                <input type="date" id="fechaFabricacion" name="fechaFabricacion" v-model="fechaFabricacion">
            </div>
            <div class="form-group">
                <label for="fechaMatricula">Fecha de Matricula</label>
                <input type="date" id="fechaMatricula" name="fechaMatricula" v-model="fechaMatricula">
            </div>
            <button type="submit">Enviar</button>
        </form>
    </div>
</template>
<script>
import { agregarVehiculo } from '../clients/AppClient';

export default {
    data() {
        return {
            id: '',
            modelo: '',
            chasis: null,
            fechaFabricacion: null,
            fechaMatricula: null,
            token: localStorage.getItem('token') || null
        };
    },
    watch: {
        token(newToken) {
            if (newToken) {
                this.$emit('token-updated', newToken);
            }
        }
    },
    methods: {
        async handleSubmit() {
            try {
                const vehiculo = {
                    id: this.id,
                    modelo: this.modelo,
                    chasis: this.chasis,
                    fechaFabricacion: this.fechaFabricacion,
                    fechaMatricula: this.fechaMatricula
                };
                
                const response = await agregarVehiculo(vehiculo, this.token);
                alert('Vehículo agregado exitosamente');
                console.log('Respuesta:', response);
                
                // Limpiar el formulario
                this.id = '';
                this.modelo = '';
                this.chasis = null;
                this.fechaFabricacion = null;
                this.fechaMatricula = null;
            } catch (error) {
                alert('Error al agregar el vehículo: ' + error.message);
                console.error('Error:', error);
            }
        }
    },
    mounted() {
        if (this.token) {
            this.$emit('token-updated', this.token);
        }
    }
}
</script>
<style>

.container {
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

.form-group {
    margin-bottom: 15px;
}

input {
    width: 100%;
    padding: 8px;
    box-sizing: border-box;
}

label {
    display: block;
    margin-bottom: 5px;
}
</style>