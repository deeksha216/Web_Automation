const{test,expect}=require('@playwright/test');
const path=require('path');
const fs=require('fs');

test('Student assignment Upload and Materail Download',async({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.waitForTimeout(3000);
    console.log('student assinment portal opened');

    const filePath=path.join(__dirname,'..','Assignment.pdf');
    fs.writeFileSync(filePath,'My web automation Assignment');

    await page.locator('#file-upload').setInputFiles(filePath);

     await page.waitForTimeout(3000);

     console.log(' assinment selected'); 

    await page.locator('#file-submit').click();
    await page.waitForTimeout(3000);

   await expect(page.locator('h3')).toHaveText('File Uploaded!');
     
    await expect(page.locator('#uploaded-files')).toHaveText('Assignment.pdf');
     
    console.log('assignment submitted successfully');
     await page.waitForTimeout(3000);

      await page.goto('https://the-internet.herokuapp.com/download');
      await page.waitForTimeout(3000);

      console.log('study material page opened');

      const downloadPromise=page.waitForEvent('download');

      await page.getByText('some-file.txt',{exact:true}).click();

      const download = await downloadPromise;
       await page.waitForTimeout(3000);

       const downloadPath=path.join(__dirname,'..','downloads');

      fs.mkdirSync(downloadPath,{recursive:true});

       const fileName= download.suggestedFilename();
       const savedFilePath=path.join(downloadPath,fileName);
       await download.saveAs(savedFilePath);

       expect(fs.existsSync(savedFilePath)).toBeTruthy();
       expect(fs.statSync(savedFilePath).size).toBeGreaterThan(0);

       
      console.log('study material download successfully ');

        await page.waitForTimeout(5000);


     


})