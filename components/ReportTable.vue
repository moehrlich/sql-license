<!-- eslint-disable vue/no-v-for-template-key-on-child -->
<!-- eslint-disable vue/valid-v-slot -->
<template>
    
        <v-card flat>
            <v-data-table 
                :items="filteredData!"
                :headers="headers"
                :items-per-page="50"
                loading-text="Loading... Please wait"
                item-value="name"
                show-expand
                :expanded="[property.opener]"
            >
                <template #header.name="{ column, isSorted, getSortIcon, toggleSort }">
                    <span
                        class="me-2 cursor-pointer"
                        @click="toggleSort(column)"
                        v-text="column.title"
                    />
                    <v-icon
                        v-if="isSorted(column)"
                        :icon="getSortIcon(column)"
                        color="medium-emphasis"
                    />
                    <v-menu offset-y :close-on-content-click="false">
                        <template #activator="{ props }">
                            <v-btn icon v-bind="props">
                                <v-icon small :color="searchName['name'] ? 'primary' : ''">
                                    mdi-filter
                                </v-icon>
                            </v-btn>
                        </template>
                        <v-card elvated min-width="340">
                            <v-text-field
                                v-model="searchName['name']"
                                class="pa-4"
                                type="text"
                                label="Enter the search term"
                                :autofocus="true"
                            />
                            <template #actions>
                                <v-btn
                                    append-icon="mdi-chevron-right"
                                    color="primary"
                                    text="Clear"
                                    variant="outlined"
                                    block
                                    @click="searchName['name'] = ''"
                                />
                            </template>                            
                        </v-card>
                    </v-menu>
                </template>
                <template #expanded-row="{ columns, item }">
                   <tr>
                        <td :colspan="columns.length" class="py-2">
                            <v-expansion-panels variant="accordion">
                                <v-expansion-panel
                                    v-for="(k, i) in item.o" 
                                    :key="k.ID"
                                >
                                    <v-expansion-panel-title>
                                         <v-row no-gutters>                                            
                                            <v-col>
                                                <v-chip
                                                    color="yellow"
                                                    :text="k.ApplicationName!"
                                                    class='text-uppercase'
                                                    size='small'
                                                    label
                                                />
                                            </v-col>
                                            <v-col>
                                                <div v-if="k.changes == '' || isNull(k.changes)">
                                                    <v-chip
                                                        color="info"
                                                        size='small'
                                                        label
                                                    >
                                                        No changes since:&nbsp; <NuxtTime locale="de-DE" :datetime="k.collection_date!" minute="numeric" hour="numeric" month="long" day="numeric" year="numeric" />
                                                    </v-chip>
                                                </div>
                                                <div v-else>
                                                    <v-chip
                                                        color="error"
                                                        class='text-uppercase'
                                                        size='small'
                                                        label
                                                    >
                                                        Changed:&nbsp; <NuxtTime locale="de-DE" :datetime="k.collection_date!" minute="numeric" hour="numeric" month="long" day="numeric" year="numeric" />
                                                    </v-chip>
                                                </div>
                                            </v-col>
                                            <v-col>
                                                <v-chip
                                                    :color="k.licensing_status ? 'red' : 'green'"
                                                    :text="k.licensing_status ? 'Not Compliant' : 'Compliant'"
                                                    class='text-uppercase'
                                                    size='small'
                                                    label
                                                />
                                            </v-col>
                                            <v-col>
                                                <v-chip size='small' label><v-icon icon="mdi-cpu-64-bit" />&nbsp;{{ k.processors }}</v-chip> &nbsp;
                                                <v-chip size='small' label><v-icon icon="mdi-counter" />&nbsp;{{ k.cores }}</v-chip>&nbsp;
                                                <v-chip size='small' label><v-icon icon="mdi-memory" />&nbsp;{{ k.ram }}</v-chip>&nbsp;
                                                <v-chip size='small' label><v-icon icon="mdi-map-marker" />&nbsp;{{ k.location }}</v-chip>
                                            </v-col>
                                            <v-col>
                                                <v-chip size='small' label>
                                                    <v-icon icon="mdi-update" />&nbsp;<NuxtTime :datetime="k.lastInventoryDate!" minute="numeric" hour="numeric" month="long" day="numeric" year="numeric"/>
                                                </v-chip>&nbsp;
                                                <v-chip size='small' label>
                                                    <v-icon icon="mdi-account" />&nbsp;{{ k.lastLoggedOnUser }}
                                                </v-chip>
                                            </v-col>                
                                        </v-row>
                                    </v-expansion-panel-title>
                                    <v-expansion-panel-text class="bg-blue-grey-lighten-5">
                                        <v-form>
                                             <v-container fluid>
                                                <v-row v-if="k.changes?.length! > 0">
                                                    <v-col>
                                                        <v-alert type="error" title="Changes:">
                                                            {{ k.changes }}
                                                        </v-alert>
                                                    </v-col>
                                                </v-row>
                                                <v-row>
                                                    <v-col>
                                                        <v-text-field
                                                            v-model="k.assignedTo"
                                                            label="Assigned User"
                                                            prepend-icon="mdi-devices"
                                                        />
                                                    </v-col>
                                                    <v-col>
                                                        <v-switch
                                                            v-model="k.licensing_status"
                                                            color="success"
                                                            :label="k.licensing_status ? 'Licensing: Not Compliant' : 'Licensing: Compliant'"
                                                            :false-value=true                                     
                                                            :true-value=false
                                                            prepend-icon="mdi-license"
                                                        />                                                    
                                                    </v-col>
                                                </v-row>
                                                <v-row>
                                                    <v-col>
                                                        <v-textarea v-model="k.comments" label="Comments" prepend-icon="mdi-comment-text-outline" />
                                                    </v-col>
                                                </v-row>
                                                <v-row>
                                                    <v-col>                                                    
                                                        <v-btn :loading="loading" prepend-icon="mdi-arrow-right" block color="info" @click="submit(k.ID, k.name, i)"> Submit </v-btn>                                                       
                                                    </v-col>
                                                </v-row>
                                            </v-container>
                                        </v-form>
                                    </v-expansion-panel-text>
                                </v-expansion-panel>
                            </v-expansion-panels>
                        </td>
                    </tr>
                </template>
            </v-data-table>
        </v-card>
</template>

<script setup lang='ts'>
    //sweetalert import
    import Swal from 'sweetalert2'
    //mixin for sweetalert button
    const swalClass = Swal.mixin({
    customClass: {
            confirmButton: "v-btn v-btn--block v-btn--elevated v-theme--dark bg-info v-btn--density-default v-btn--size-default v-btn--variant-elevated"
        },
        buttonsStyling: false
    })

    //define property from parent component
    const property = defineProps({
        data: {
            type: Object as PropType<{
                name: string,
                changes: string | null, 
                collection_date: string | null, 
                licensing_status: boolean | null, 
                deviceType: string | null, 
                cores: number | null, 
                processors: number | null, 
                comments: string | null, 
                ID: number,
                ram: number | null,
                ApplicationName: string | null,
                License_Name: string | null,
                License_Type: string | null,
                lastLoggedOnUser: string | null,
                assignedTo: string | null,
                location: string| null,
                lastInventoryDate: string  | null,
                system_application: string | null,
                uid: string | null,
                actual_po: string | null,
                sa_expiry: string | null,
                it_ot_loc: number | null,
                ha_status: boolean | null,
                accessing_devices: number | null,
                accessing_users: number | null
            }[]>,
            required: true,
        },
        opener: {
            type: String,
            required: true
        }
    })    

    //define properties from parent component
    const { data } = property

    // Table Headers
    const headers = ref([
        {title: 'Name', value: 'name', key: 'name', align: 'start'},
    ] as const)

     // filter for table array
    const searchName = ref({name: ''})
   
    //compute data array to show table result
    const filteredData = computed(() => {
       
            const upper = useEach(data, (o) => {
                return o.name = useToUpper(o.name)
            })

            const group = useGroupBy(upper, 'name')

            const mapped = useMap(group, (o, k) => {
                return {name: k, o}
            })

            if (searchName.value.name.length > 0) {
                /*return useFilter(data.value, {'name' : searchName.value})*/
                return mapped.filter((item: Record<string, unknown>) => {
                    return Object.entries(searchName.value).every(([key, value]: [string, string]) => {
                        return ((item as Record<string, unknown>)[key] || "").toString().toUpperCase().includes(value.toString().toUpperCase())
                    })
                })
            
            } else {

                return mapped
            }
        
    })

    //loader for submit button
    const loading = ref(false)

    //emitter for parent component
    const emit = defineEmits(['updated'])

    //submit function
    async function submit(id: number, name: string, index: number) {
        loading.value = true        
        const {status, error} = await useFetch('/api/submit', {
            method: 'post',
            body: useFlatten(useFilter(data, {'ID' : id}))
        })

        if(status.value === 'success'){
            loading.value = false
            swalClass.fire({
                icon: "success",
                title: "Attention",
                text: 'Server: ' + name + ' successfully updated'
            }).then(() => {
                closeAndEmitRefresh(name, index)
            })      
        } else {
            loading.value = false
            swalClass.fire({
                icon: "error",
                title: "Oops...",
                text: error.value?.message ,
            })
        }
    }

    //send emit when submit is successfull
    function closeAndEmitRefresh(name: string, index: number) {
            emit('updated', name, index)
    }

   
    
</script>