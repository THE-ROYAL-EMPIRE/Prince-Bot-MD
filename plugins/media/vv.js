import {
  downloadMediaMessage
} from "@whiskeysockets/baileys";

import {
  registerCommand
} from "../../lib/command.js";

import {
  reply,
  unwrapMessage
} from "../../lib/message.js";

import {
  config
} from "../../config.js";


function getContext(message) {
  const msg = unwrapMessage(message.message);
  const seen = new Set();

  function findContext(value, depth = 0) {
    if (!value || typeof value !== "object" || depth > 6 || seen.has(value)) return null;
    seen.add(value);

    if (value.contextInfo) return value.contextInfo;

    for (const child of Object.values(value)) {
      const found = findContext(child, depth + 1);
      if (found) return found;
    }
    return null;
  }

  return findContext(msg);
}


function unwrapQuotedMessage(message) {

  if (!message) {
    return null;
  }

  if (
    message.ephemeralMessage?.message
  ) {

    return unwrapQuotedMessage(
      message.ephemeralMessage.message
    );
  }

  if (
    message.viewOnceMessage?.message
  ) {

    return unwrapQuotedMessage(
      message.viewOnceMessage.message
    );
  }

  if (
    message.viewOnceMessageV2?.message
  ) {

    return unwrapQuotedMessage(
      message.viewOnceMessageV2.message
    );
  }

  if (
    message.viewOnceMessageV2Extension?.message
  ) {

    return unwrapQuotedMessage(
      message.viewOnceMessageV2Extension.message
    );
  }

  return message;
}


function buildQuotedMessage(message) {

  const context =
    getContext(message);

  if (
    !context?.quotedMessage ||
    !context?.stanzaId
  ) {

    return null;
  }

  const quotedMessage =
    unwrapQuotedMessage(
      context.quotedMessage
    );

  if (!quotedMessage) {
    return null;
  }

  const key = {

    remoteJid:
      message.key.remoteJid,

    id:
      context.stanzaId,

    fromMe:
      false
  };

  if (context.participant) {

    key.participant =
      context.participant;
  }

  return {

    key,

    message:
      quotedMessage
  };
}


function detectMedia(message) {

  if (message.imageMessage) {

    return {
      type: "image",
      content: message.imageMessage
    };
  }

  if (message.videoMessage) {

    return {
      type: "video",
      content: message.videoMessage
    };
  }

  if (message.audioMessage) {

    return {
      type: "audio",
      content: message.audioMessage
    };
  }

  if (message.stickerMessage) {

    return {
      type: "sticker",
      content: message.stickerMessage
    };
  }

  if (message.documentMessage) {

    return {
      type: "document",
      content: message.documentMessage
    };
  }

  return null;
}
