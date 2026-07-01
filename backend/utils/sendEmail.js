// const nodeMailer = require('nodemailer');
const sgMail = require('@sendgrid/mail');

const sendEmail = async (options) => {
    const isMock = !process.env.SENDGRID_API_KEY || 
                   process.env.SENDGRID_API_KEY.includes('apikey') || 
                   process.env.SENDGRID_API_KEY.includes('key') || 
                   process.env.SENDGRID_API_KEY === 'SG.apikey';

    if (isMock) {
        console.log("=== [Mock Email Sent] ===");
        console.log("To:", options.email);
        console.log("Template ID:", options.templateId);
        console.log("Data:", JSON.stringify(options.data, null, 2));
        console.log("=========================");
        return;
    }

    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    const msg = {
        to: options.email,
        from: process.env.SENDGRID_MAIL,
        templateId: options.templateId,
        dynamic_template_data: options.data,
    }
    sgMail.send(msg).then(() => {
        console.log('Email Sent')
    }).catch((error) => {
        console.error(error)
    });
};

module.exports = sendEmail;