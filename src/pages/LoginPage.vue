<template>
    <q-page class="flex column flex-center">
        <h1> Sign in to VPWA Slack IRC </h1>
        <p> enter your credentials </p>

        <!-- LOGIN FORM -->
        <div class="q-pa-md" style="max-width: 480px; width: 95%;">
            <q-form @submit="onSubmit()" class="q-gutter-md">

                <q-input filled v-model="email" label="Email address" />
                <q-input v-model="password" filled :type="isPwd ? 'password' : 'text'" label="Password">
                    <template v-slot:append>
                        <q-icon :name="isPwd ? 'visibility_off' : 'visibility'" class="cursor-pointer"
                            @click="isPwd = !isPwd" />
                    </template>
                </q-input>

                <div>
                    <q-btn label="LOGIN" type="submit" color="primary" />
                </div>
            </q-form>
        </div>

    </q-page>
</template>
  
<script lang="ts">
import { defineComponent, ref } from 'vue'
import { useQuasar } from 'quasar'

/* router */
import { useRouter } from 'vue-router'


export default defineComponent({
    name: 'LoginPage',

    setup() {
        const $q = useQuasar()
        const router = useRouter()



        let email = ref('')
        let password = ref('')

        const onSubmit = () => {
            /* Rework this to use the API */
            if (email.value === 'admin' && password.value === 'admin') {
                /* show success message top right */
                $q.notify({
                    message: 'Welcome back!',
                    color: 'positive',
                    position: 'top-right',
                })

                /* redirect to home page */
                router.push('/')

            } else {
                $q.notify({
                    message: 'Looks like either the email/username or password is wrong.',
                    color: 'negative',
                    position: 'top-right',
                })
            }
        }

        return {
            email,
            password,
            onSubmit,
            isPwd: ref(true),
        }
    },
})

</script>
 
<style lang="scss" scoped>
.q-input {
    background-color: white;
    border-radius: 5px;
}

.q-btn {
    width: 100%;
    border-radius: 5px;
    background-color: #E51670 !important;
    height: 56px;
}
</style>