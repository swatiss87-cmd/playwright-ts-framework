import {test,expect} from '@playwright/test';

test('read text inside nexted frames', async ({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/nested_frames");

    const right = page.frameLocator('frame[name="frame-top"]').frameLocator('frame[name="frame-right"]');
    await expect(right.getByText("RIGHT")).toHaveText("RIGHT");

});

test('accept a js alert',async ({page})=>    
    {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        page.on('dialog',dialog => dialog.accept());
        await page.getByRole("button", {name : "Click for JS Alert"}).click();
        await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");
});

test('dismiss a js alert',async ({page})=>    
    {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        page.on('dialog',dialog => dialog.dismiss());
        await page.getByRole("button", {name : "Click for JS Confirm"}).click();
        await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
});

test('prompt with text',async ({page})=>    
    {
        await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
        page.on('dialog',dialog => dialog.accept("Swati"));
        await page.getByRole("button", {name : "Click for JS Prompt"}).click();
        await expect(page.locator("#result")).toHaveText("You entered: Swati");
});

test('handle a new window', async ({page,context})=>
{
await page.goto("https://the-internet.herokuapp.com/windows");

 const [newPage] = await Promise.all([
 context.waitForEvent('page'),
 page.getByRole("link", {name:"Click Here"}).click(),
]);
await expect(newPage.getByRole("heading")).toHaveText("New Window");
});

test('file upload', async({page})=>
{
await page.goto("https://the-internet.herokuapp.com/upload");
await page.locator("#file-upload").setInputFiles('test-data/sample.txt');
//const filePath = path.join(__dirname, 'test-data', 'sample.pdf');

await page.getByRole("button",{name: "Upload"}).click();
await expect(page.getByRole("heading")).toHaveText("File Uploaded!")
await expect(page.locator("#uploaded-files")).toContainText("sample.txt");
});

test('show content', async({page})=>
{
await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");
await page.getByRole("button", {name:"Start"}).click();
await expect(page.locator("#finish")).toHaveText("Hello World!", {timeout: 10000});

});

test('handle a new window or child window', async ({page,context})=>
{
await page.goto("https://the-internet.herokuapp.com/windows");
const newPromise = context.waitForEvent('page');
page.getByRole("link", {name:"Click Here"}).click();
const newPage = await newPromise;
await expect(newPage.getByRole("heading")).toHaveText("New Window");
});

test('download a file', async ({page,context})=>
{
    test.setTimeout(60000);
await page.goto("https://the-internet.herokuapp.com/download");
const downloadPromise = page.waitForEvent('download');
await page.getByRole("link", {name: 'playwright_note.txt'}).click();
const newdownload = await downloadPromise;
await newdownload.saveAs('downloads/'+ newdownload.suggestedFilename());
});