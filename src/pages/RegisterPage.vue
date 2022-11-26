<template>
    <q-page class="row items-center justify-evenly">
        <q-card square style="width: 400px; padding:50px">
            <q-card-section>
                <div class="text-h6">
                    Register
                </div>
            </q-card-section>

            <q-form ref="form" class="q-gutter-md">
                <q-card-section>
                    <q-input name="email" id="email" v-model.trim="form.email" type="email" label="Email" autofocus />
                    <q-input name="nickname" id="nickname" v-model.trim="form.nickname" label="Nickname" />
                    <q-input name="first_name" id="first_name" v-model.trim="form.firstName" label="First name" />
                    <q-input name="last_name" id="last_name" v-model.trim="form.lastName" label="Last name" />
                    <q-input id="password" name="password" v-model="form.password" label="Password"
                        :type="showPassword ? 'text' : 'password'" bottom-slots>
                        <template v-slot:append>
                            <q-icon :name="showPassword ? 'visibility' : 'visibility_off'" class="cursor-pointer"
                                @click="showPassword = !showPassword" />
                        </template>
                    </q-input>
                    <q-input id="password_confirmation" name="password_confirmation" v-model="form.passwordConfirmation"
                        label="Confirm Password" :type="showPassword ? 'text' : 'password'" bottom-slots>
                        <template v-slot:append>
                            <q-icon :name="showPassword ? 'visibility' : 'visibility_off'" class="cursor-pointer"
                                @click="showPassword = !showPassword" />
                        </template>
                    </q-input>
                </q-card-section>

                <q-card-actions align="between">
                    <q-btn label="Login" size="sm" flat :to="{ name: 'login' }" class="login-secondary"></q-btn>
                    <q-btn label="Register" color="primary" :loading="loading" @click="onSubmit" />
                </q-card-actions>
            </q-form>
        </q-card>
    </q-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { RouteLocationRaw } from 'vue-router'

export default defineComponent({
  name: 'RegisterPage',
  data () {
    return {
      form: { email: '', nickname: '', firstName: '', lastName: '', password: '', passwordConfirmation: '' },
      showPassword: false
    }
  },
  computed: {
    redirectTo (): RouteLocationRaw {
      return { name: 'login' }
    },
    loading (): boolean {
      return this.$store.state.auth.status === 'pending'
    }
  },
  methods: {
    onSubmit () {
      this.$store.dispatch('auth/register', this.form).then(() => this.$router.push(this.redirectTo))
    }
  }
})
</script>

<style>
  .login-secondary span{
    color: black
  }
  </style>
