import {
  CreateQueueCommand,
  GetQueueUrlCommand,
  SendMessageCommand,
  ReceiveMessageCommand,
  DeleteMessageCommand,
  PurgeQueueCommand,
} from "@aws-sdk/client-sqs";
import { sqsClient } from "../config/aws.js";

const QUEUE_NAME = process.env.QUEUE_NAME;

let queueUrl = "";

export async function ensureQueue() {
  try {
    const { QueueUrl } = await sqsClient.send(
      new CreateQueueCommand({ QueueName: QUEUE_NAME })
    );
    queueUrl = QueueUrl;
  } catch (err) {
    if (err.name === "QueueAlreadyExists") {
      const { QueueUrl } = await sqsClient.send(
        new GetQueueUrlCommand({ QueueName: QUEUE_NAME })
      );
      queueUrl = QueueUrl;
    } else {
      throw err;
    }
  }
}

export async function sendMessage(body) {
  await sqsClient.send(
    new SendMessageCommand({
      QueueUrl: queueUrl,
      MessageBody: typeof body === "string" ? body : JSON.stringify(body),
    })
  );
}

export async function receiveMessages(maxMessages = 10) {
  const { Messages } = await sqsClient.send(
    new ReceiveMessageCommand({
      QueueUrl: queueUrl,
      MaxNumberOfMessages: maxMessages,
      WaitTimeSeconds: 5,
    })
  );
  return Messages || [];
}

export async function deleteMessage(receiptHandle) {
  await sqsClient.send(
    new DeleteMessageCommand({
      QueueUrl: queueUrl,
      ReceiptHandle: receiptHandle,
    })
  );
}

export async function purgeQueue() {
  await sqsClient.send(
    new PurgeQueueCommand({ QueueUrl: queueUrl })
  );
}
