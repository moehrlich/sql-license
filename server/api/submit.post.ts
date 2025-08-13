
import prisma from '~/lib/prisma'

const timeConsumingBackgroundTask = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
};


export default defineEventHandler(async (event) => {

  event.waitUntil(timeConsumingBackgroundTask())

  const body = await readBody(event)

  try {
    await prisma.tbl_Flexera_SQL_Inventory.update({
        where: { ID: body[0].ID },
        data: {
          system_application: body[0].system_application,
          uid: body[0].uid,
          actual_po: body[0].actual_po,
          sa_expiry: body[0].sa_expiry,
          it_ot_loc: body[0].it_ot_loc,
          ha_status: body[0].ha_status,
          accessing_devices: parseInt(body[0].accessing_devices),
          accessing_users: parseInt(body[0].accessing_users),
          comments: body[0].comments,
          licensing_status: body[0].licensing_status
        }
    })  

    return 'success'

  } 
  catch (error)
  {
    return error
  }


})