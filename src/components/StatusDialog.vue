<script lang="ts">
import { useQuasar } from 'quasar'
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'StatusDialog',
    setup() {
        const $q = useQuasar()

        function radio() {
            $q.dialog({
                title: 'Options',
                message: 'Choose an option:',
                options: {
                    type: 'radio',
                    model: 'opt1',
                    // inline: true
                    items: [
                        { label: 'Option 1', value: 'opt1', color: 'secondary' },
                        { label: 'Option 2', value: 'opt2' },
                        { label: 'Option 3', value: 'opt3' }
                    ]
                },
                cancel: true,
                persistent: true
            }).onOk(data => {
                // console.log('>>>> OK, received', data)
            }).onCancel(() => {
                // console.log('>>>> Cancel')
            }).onDismiss(() => {
                // console.log('I am triggered on both OK and Cancel')
            })
        }
        return { radio }
    }
})
</script>