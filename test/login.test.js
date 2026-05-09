import assert from 'node:assert';
import { Builder, Browser, By, Key, until } from 'selenium-webdriver';

describe('Testes de Módulo de Login', function(){
    it('Deve permitir o Login quando usar credenciais válidas', async () => {
        // Arrange (Criar constantes com credenciais e mensagens esperadas)
        const driver = await new Builder().forBrowser(Browser.CHROME).build();    
        await driver.manage().setTimeouts({ implicit: 5000 });  
        await driver.get('https://quick-notes.club');

        // Act (Interagir com a aplicação fazendo Login)
        await driver.findElement(By.id('login-email')).sendKeys('etbilu@test.com');
        await driver.findElement(By.id('login-password')).sendKeys('teste123', Key.RETURN);

        // Assert (Validar que o teste passou)
        await driver.wait(until.elementIsVisible(driver.findElement(By.id('user-name'))), 9000)
        const saudacao = await driver.findElement(By.id('user-name')).getText();
        assert.equal(saudacao, 'Hi, ET Bilu'); 
    });
});
