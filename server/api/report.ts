import prisma from '~/lib/prisma'

export default defineEventHandler(async () => {

  return await prisma.tbl_Flexera_SQL_Inventory.findMany({
    where: {
      is_current: true,
      NOT: {
            OR: [
                {
                Application_BaseName: {
                    contains: 'Standard'
                } 
                },
                {
                Application_BaseName: {
                    contains: 'Enterprise'
                } 
                }
            ]
        }
    },
    orderBy: {
      name: 'asc'
    }
  })
})