import { RequestHandler } from "express";
import { eventService } from "./events.service";

const createEvents : RequestHandler = async(req, res) => {
    try {
        
        const result = await eventService.createEvents(req.body)

        res.status(201).json({
            success : true,
            message : "event create successfully!!",
            data : result.rows[0]
        })
    } catch (error : any) {
        res.status(500).json({
            success : false,
            message : error?.message,
            error : error
        })
    }
}
const getAllBooks : RequestHandler = async(req, res) => {
    try {
        
        const result = await eventService.getAllEvents(req.query.search as string)

        res.status(201).json({
            success : true,
            message : "event Retrieved successfully!!",
            data : result.rows
        })
    } catch (error : any) {
        res.status(500).json({
            success : false,
            message : error?.message,
            error : error
        })
    }
}
const getSingleEvent : RequestHandler = async(req, res) => {
    try {
        
        const id = req.params.id
        const result = await eventService.getSingleEvent(id as string)

        res.status(201).json({
            success : true,
            message : "Single Event Retrieved successfully!!",
            data : result.rows
        })
    } catch (error : any) {
        res.status(500).json({
            success : false,
            message : error?.message,
            error : error
        })
    }
}

const updateEvent : RequestHandler = async(req, res) => {
    try {
        const id = req.params.id;
        
        const result = await eventService.updateEvents(id as string, req.body)

        res.status(201).json({
            success : true,
            message : "event Updated successfully!!",
            data : result.rows
        })
    } catch (error : any) {
        res.status(500).json({
            success : false,
            message : error?.message,
            error : error
        })
    }
}

const deleteEvent : RequestHandler = async(req, res) => {
    try {
        const id = req.params.id;
        
        const result = await eventService.deleteEvent(id as string)

        res.status(201).json({
            success : true,
            message : "event deleted successfully!!",
            data : result.rows
        })
    } catch (error : any) {
        res.status(500).json({
            success : false,
            message : error?.message,
            error : error
        })
    }
}

export const eventsController = {
    createEvents,
    getAllBooks,
    updateEvent,
    deleteEvent,
    getSingleEvent,
}