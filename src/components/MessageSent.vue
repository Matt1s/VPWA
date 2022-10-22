<template>
    <div class="row flex">
        <div class="message q-pa-md row justify-center">
            <q-avatar>
                <img src="https://cdn.quasar.dev/img/avatar.png">
            </q-avatar>
            <div class="message-content q-ml-md">
                <div class="message-header">
                    <div class="message-sender">Pakán</div>
                    <div class="message-time">12:00</div>
                </div>
                <div class="message-body">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quae.
                </div>
            </div>
        </div>
    </div>
</template>
  
<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'MessageSent',

    props: {
        side: {
            type: String,
            default: 'left'
        }
    }
});



</script>

<style lang="scss">
.message {
    background-color: #fff;
    border-radius: 1rem;
    margin-bottom: 1rem;
    background-color: $secondary;
    align-items: center;
    width: fit-content;
    color: white
}
</style>
  