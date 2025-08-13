<!-- eslint-disable vue/no-v-for-template-key-on-child -->
<!-- eslint-disable vue/valid-v-slot -->
<template>
        <v-card flat>
            <v-data-table 
                :headers="headers" 
                :items="filteredData!"
                :items-per-page="50"
                loading-text="Loading... Please wait"
                item-value="ID"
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

                <template #header.location="{ column, isSorted, getSortIcon, toggleSort }">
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
                                    <v-icon small :color="searchName['location'] ? 'primary' : ''">
                                        mdi-filter
                                    </v-icon>
                                </v-btn>
                            </template>
                            <v-card elvated min-width="340">
                                <v-select
                                    v-model="searchName['location']"
                                    class="pa-4"
                                    label="Status"
                                    :items="location"
                                    item-title="description"
                                    item-value="location"
                                    variant="outlined"
                                    :autofocus="true"
                                />
                                <template #actions>
                                    <v-btn
                                        append-icon="mdi-chevron-right"
                                        color="primary"
                                        text="Clear"
                                        variant="outlined"
                                        block
                                        @click="searchName['location'] = ''"
                                    />
                                </template>                            
                            </v-card>
                        </v-menu>
                </template>

                <template #header.licensing_status="{ column, isSorted, getSortIcon, toggleSort }">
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
                                    <v-icon small :color="searchName['licensing_status'] ? 'primary' : ''">
                                        mdi-filter
                                    </v-icon>
                                </v-btn>
                            </template>
                            <v-card elvated min-width="340">
                                <v-select
                                    v-model="searchName['licensing_status']"
                                    class="pa-4"
                                    label="Status"
                                    :items="dropitems"
                                    item-title="description"
                                    item-value="state"
                                    variant="outlined"
                                    :autofocus="true"
                                />
                                <template #actions>
                                    <v-btn
                                        append-icon="mdi-chevron-right"
                                        color="primary"
                                        text="Clear"
                                        variant="outlined"
                                        block
                                        @click="searchName['licensing_status'] = ''"
                                    />
                                </template>                            
                            </v-card>
                        </v-menu>
                </template>

                <template #expanded-row="{ columns, item }">
                    <tr v-if="item.changes == '' || isNull(item.changes)">
                        <td :colspan="columns.length" class="py-2">
                            <v-alert type="info">
                                No changes since: <NuxtTime locale="de-DE" :datetime="item.collection_date!" minute="numeric" hour="numeric" month="long" day="numeric" year="numeric" />
                            </v-alert>
                        </td>
                    
                    </tr>
                    <tr v-else>
                        <td :colspan="columns.length" class="py-2">
                            <v-alert type="error" title="Changes:">
                                {{ item.changes }}
                            </v-alert>
                        </td>
                    
                    </tr>
                    <tr>
                        <td :colspan="columns.length" class="py-2">
                            <v-sheet border rounded>
                                <v-table class="text-caption bg-blue-lighten-5 border-background" density="compact">
                                    <tbody>
                                        <tr align="right">
                                        <th>Device Type:</th>

                                        <td>{{ item.deviceType }}</td>
                                        </tr>

                                        <tr align="right">
                                        <th>Cores:</th>

                                        <td>{{ item.cores }}</td>
                                        </tr>

                                        <tr align="right">
                                        <th>Processors:</th>

                                        <td>{{ item.processors }}</td>
                                        </tr>

                                        <tr align="right">
                                        <th>RAM:</th>

                                        <td>{{ item.ram }}</td>
                                        </tr>

                                        <!--tr align="right">
                                        <th>IP:</th>

                                        <td>{{ item.ipAddress }}</td>
                                        </tr>

                                        <tr align="right">
                                        <th>MAC:</th>

                                        <td>{{ item.macAddresses }}</td>
                                        </tr-->

                                        <tr align="right">
                                        <th>SQL-Application:</th>

                                        <td>{{ item.ApplicationName }}</td>
                                        </tr>

                                        <tr align="right">
                                        <th>License Name:</th>

                                        <td>{{ item.License_Name }}</td>
                                        </tr>

                                        <tr align="right">
                                        <th>License Type:</th>

                                        <td>{{ item.License_Type }}</td>
                                        </tr>

                                        <tr align="right">
                                        <th>Last Logged User:</th>

                                        <td>
                                            {{ item.lastLoggedOnUser }}
                                        </td>
                                        </tr>

                                        <tr align="right">
                                        <th>Last Inventory Date:</th>

                                        <td>
                                            <NuxtTime :datetime="item.lastInventoryDate!" minute="numeric" hour="numeric" month="long" day="numeric" year="numeric"/>
                                        </td>
                                        </tr>
                                    </tbody>
                                </v-table>
                            </v-sheet>
                        </td>
                    </tr>
                    <tr>
                        <td :colspan="columns.length" class="py-2">
                            <v-form class="bg-blue-grey-lighten-5 border rounded">
                                <v-container fluid>
                                    <v-row>
                                        <v-col>
                                            <v-text-field
                                                v-model="item.system_application"
                                                label="System Application"
                                                prepend-icon="mdi-application"
                                            />
                                        </v-col>
                                        <v-col>
                                            <v-text-field
                                                v-model="item.uid"
                                                label="UID"
                                                prepend-icon="mdi-safe"
                                            />
                                        </v-col>
                                        <v-col>
                                            <v-text-field
                                                v-model="item.actual_po"
                                                label="Actual PO"
                                                prepend-icon="mdi-wallet"
                                            />
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col>
                                            <v-date-input
                                                v-model="item.sa_expiry"
                                                label="SA Expiry Status"
                                                prepend-icon="mdi-update"
                                                input-format="dd.mm.yyyy"
                                            />
                                        </v-col>
                                        <v-col>
                                            <v-radio-group
                                                v-model="item.it_ot_loc"
                                                inline
                                                prepend-icon="mdi-server"
                                            >
                                                <v-radio
                                                    label="Unknown"
                                                    :value=null
                                                    color="grey"
                                                />
                                                <v-radio
                                                    label="IT"
                                                    :value="1"
                                                    color="success"
                                                />
                                                <v-radio
                                                    label="OT"
                                                    :value="2"
                                                    color="orange"
                                                />
                                            </v-radio-group>
                                        </v-col>
                                        <v-col>
                                            <v-switch
                                                v-model="item.ha_status"
                                                color="indigo"
                                                :label="item.ha_status == null || !item.ha_status ? 'HA-Status: Not Set' : 'HA-Status: Set'" 
                                                :false-value=false                                     
                                                :true-value=true
                                                prepend-icon="mdi-server-plus"                                      
                                            />
                                        </v-col>    
                                        <v-col>
                                            <v-switch
                                                v-model="item.licensing_status"
                                                color="success"
                                                :label="item.licensing_status ? 'Licensing: Not Compliant' : 'Licensing: Compliant'"
                                                :false-value=true                                     
                                                :true-value=false
                                                prepend-icon="mdi-license"
                                            />
                                        </v-col>                                    
                                    </v-row>
                                    <v-row v-if="item.License_Type == 'Device' || item.License_Type == 'User'">
                                        <v-col>
                                            <v-text-field
                                                v-model="item.accessing_devices"
                                                label="Accessing Devices"
                                                prepend-icon="mdi-devices"
                                            />
                                        </v-col>
                                        <v-col>
                                            <v-text-field
                                                v-model="item.accessing_users"
                                                label="Accessing Users"
                                                prepend-icon="mdi-account"
                                            />
                                        </v-col>                                    
                                    </v-row>
                                    <v-row>
                                        <v-col>
                                            <v-textarea v-model="item.comments" label="Comments" prepend-icon="mdi-comment-text-outline" />
                                        </v-col>
                                    </v-row>  
                                    <v-row>
                                        <v-col>
                                            <v-btn :loading="loading" prepend-icon="mdi-arrow-right" block color="info" @click="submit(item.ID)"> Submit </v-btn>
                                        </v-col>
                                    </v-row>                                 
                                </v-container>
                            </v-form>
                        </td>
                    </tr>
                </template>
                <template #item.licensing_status='{ item }'>
                    <div class='text-end'>
                    <v-chip
                        :color="item.licensing_status ? 'red' : 'green'"
                        :text="item.licensing_status ? 'Not Compliant' : 'Compliant'"
                        class='text-uppercase'
                        size='small'
                        label
                    />
                    </div>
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
        {title: 'Location', value: 'location', key: 'location', align: 'start'},
        {title: 'License Status', value: 'licensing_status', key: 'licensing_status', align: 'end'}
    ] as const)


    // Dropdown Item for Compliant mode
    const dropitems = [
        { state: '', description: 'All' },
        { state: 'false', description: 'Compliant' },
        { state: 'true', description: 'Not Compliant' }
    ]

    //compute data array to show location condensed based on all records
    const location = computed(() => {

        const d = useOrderBy(useUniq(useFilter(useMap(data, 'location'))))

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const b = Object.entries(d).map(([key, value]) => ({'location': value, 'description': value}))

        return [{'location': '', 'description': 'All'},...b]
    })

    // filter for table array
    const searchName = ref({name: '', location: '', licensing_status: ''})

    //compute data array to show table result
    const filteredData = computed(() => {
        if (searchName.value.name.length > 0 || searchName.value.location.length > 0 || searchName.value.licensing_status.length > 0) {
            /*return useFilter(data.value, {'name' : searchName.value})*/
            return data!.filter((item: Record<string, unknown>) => {
                return Object.entries(searchName.value).every(([key, value]: [string, string]) => {
                    return ((item as Record<string, unknown>)[key] || "").toString().toUpperCase().includes(value.toString().toUpperCase());
                });
            });
            
        } else {
            return data
        }
    })

    //loader for submit button
    const loading = ref(false)

    //emitter for parent component
    const emit = defineEmits(['updated'])

    //submit function
    async function submit(id: number) {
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
                text: 'ID: ' + id + ' successfully updated'
            }).then(() => {
                closeAndEmitRefresh(id)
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
    function closeAndEmitRefresh(id: number) {
            emit('updated', id)
    }
</script>